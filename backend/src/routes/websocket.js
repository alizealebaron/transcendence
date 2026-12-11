/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* websocket.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 21:49:17 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 13:19:22 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { addSocket, removeSocket, getSockets, getOnlineUsers, getUserCount } from "../utils/connections.js"
import { sendChatMessage, getRoomHistory } from "../utils/chat.js"
import { sendPacket, sendToUsers, errorPacket, errorChatPacket } from "../utils/send.js"
import { handleBattleActionPacket, handleBattleStatePacket, sendBattleState, handleBattleForfeit, handleBattleDisconnect, handleBattleReconnect } from "./battle/battle_packets.js"
import { getIncoming, isExpired } from "../utils/battle/challenge/challenge.js"
import { handleChallengePackets, cancelChallengesOf, handleChallengeAccept, handleChallengeCancel, handleChallengeDecline, buildChallengeReceived} from "./battle/challenge_packets.js"
import { handleMatchmakingJoin, handleMatchmakingLeave, startMatchmakingTick } from "./battle/matchmaking_packet.js"
import { leaveQueue } from "../utils/battle/matchmaking/queue.js"

const HEARTBEAT_INTERVAL = 30000 // 30 s

// Heartbeat : detecte les clients deconnectes sans evenement 'close'.
// Toutes les 30 s, chaque client encore vivant repond 'pong' et reste isAlive = true.
// S'il n'a pas repondu au ping precedent, on le coupe avec terminate().
// La fermeture declenche ensuite 'close' -> removeSocket() nettoie la Map des connexions.

// Envoie un message a tous les utilisateurs connectes, sauf au socket expediteur.
function broadcast(packet, sender = null) {
	const onlineUsers = getOnlineUsers()
	for (const userId of onlineUsers) {
		const sockets = getSockets(userId)
		for (const socket of sockets) {
			if (socket !== sender) {
				sendPacket(socket, packet)
			}
		}
	}
}

// Enregistre un message dans la db et l'envoie (sans le renvoyer au socket expediteur).
async function handleMessagePacket(socket, packet) {
	const sent = await sendChatMessage(socket.user_id, packet)
	if (!sent.ok) {
		sendPacket(socket, errorChatPacket(sent.code, sent.status))
		return
	}

	sendToUsers(sent.targetUserIds, sent.message, socket)
}

// Renvoie l'historique des messages d'une room.
async function handleHistoryPacket(socket, packet) {
	const history = await getRoomHistory(socket.user_id, packet)
	if (!history.ok) {
		sendPacket(socket, errorChatPacket(history.code, history.status))
		return
	}

	sendPacket(socket, {
		type: "HISTORY",
		room: history.room,
		room_type: history.room_type,
		messages: history.messages,
		hasMore: history.hasMore,
		nextBefore: history.nextBefore
	})
}

// Dico pour associer les types de packets a leur fonction de handle.
const packetHandlers = new Map([
	["MESSAGE", handleMessagePacket],
	["HISTORY", handleHistoryPacket],
	["BATTLE_ACTION", handleBattleActionPacket],
	["BATTLE_STATE", handleBattleStatePacket],
	["CHALLENGE_SEND", handleChallengePackets],
	["CHALLENGE_CANCEL", handleChallengeCancel],
	["CHALLENGE_DECLINE", handleChallengeDecline],
	["CHALLENGE_ACCEPT", handleChallengeAccept],
	["BATTLE_FORFEIT", handleBattleForfeit],
	["MATCHMAKING_JOIN", handleMatchmakingJoin],
	["MATCHMAKING_LEAVE", handleMatchmakingLeave],
])

// Parse le message reçu, vérifie qu'il soit valide et l'envoie au bon handler.
async function handleIncomingPacket(socket, rawMessage) {
	let packet
	try {
		packet = JSON.parse(rawMessage.toString())
	} catch (e) {
		sendPacket(socket, errorPacket(400, "Invalid JSON."))
		return
	}

	if (packet === null || typeof packet !== 'object') {
		sendPacket(socket, errorPacket(400, "Invalid packet."))
		return
	}

	const handler = packetHandlers.get(packet.type)
	if (handler === undefined) {
		sendPacket(socket, errorPacket(400, "Unknown packet type."))
		return
	}

	try {
		await handler(socket, packet)
	} catch (e) {
		console.error(`Error while handling ${packet.type} from ${socket.username}:`, e)
		sendPacket(socket, errorPacket(500, "Unexpected error while handling the packet."))
	}
}


// Heartbeat : ping chaque client. Si un client n'a pas repondu au ping precedent, on le coupe.
function checkConnections(server) {
	for (const client of server.websocketServer.clients) {
		if (client.isAlive === false) {
			client.terminate()
			continue
		}
		client.isAlive = false
		client.ping()
	}
}

// Route WebSocket du chat (GET /api/chat, prefixe defini dans server.js).
async function websocket(server) {
	// Lance le heartbeat et l'arrete quand le serveur se ferme.
	const heartbeat = setInterval(() => checkConnections(server), HEARTBEAT_INTERVAL)
	const matchmakingTimer = startMatchmakingTick()
	server.addHook('onClose', async () => {
		clearInterval(heartbeat)
		clearInterval(matchmakingTimer)
	})

	server.get('/', {websocket: true}, (socket, req) => {
		// Infos de l'utilisateur, remplies par le middleware d'authentification.
		const userId = req.user.user_id
		const userName = req.user.user_name

		socket.user_id = userId
		socket.username = userName
		socket.isAlive = true

		const clientIP = req.socket.remoteAddress
		console.log(`Client connected from ${clientIP} (user ${userName})`)

		// Ajoute le socket aux connexions. true = premiere connexion de cet utilisateur.
		const firstSocket = addSocket(userId, socket)

		// Si un combat etait en cours, annule le timer de deconnexion et previent l'adversaire.
		handleBattleReconnect(socket)

		// Peut etre le passer en packet ?
		// sendPacket(socket, {type: "WELCOME", userCount: getUserCount(), message: `Welcome! ${getUserCount()} users online.`})
		socket.send(`Welcome! ${getUserCount()} users online.`)

		sendBattleState(socket)

		// Rejoue les challenge reçus valides apres une reconnexion.
		for (const challenge of getIncoming(userId)) {
			if (isExpired(challenge)) {
				continue
			}

			sendPacket(socket, buildChallengeReceived(challenge))
		}

		// Previent les autres seulement quand l'utilisateur passe en ligne.
		if (firstSocket) {
			// Peut etre le passer en packet ?
			// broadcast({type: "USER_JOINED", userName: userName, userCount: getUserCount(), message: `${userName} joined. ${getUserCount()} users online.`}, socket)
			broadcast(`${userName} joined. ${getUserCount()} users online.`, socket)
		}

		// Reponse au ping du heartbeat : le client est toujours vivant.
		socket.on('pong', () => {
			socket.isAlive = true
		})

		// Paquets recus sous la forme { type: 'TYPE', ... }.
		socket.on('message', (message) => {
			handleIncomingPacket(socket, message)
		})


		socket.on('error', (error) => {
			console.error(`WebSocket error for ${clientIP}:`, error)
		})

		// A la fermeture : retire le socket et previent les autres si l'utilisateur est hors ligne.
		socket.on('close', () => {
			const disconnected = removeSocket(userId, socket)
			if (disconnected) {
				leaveQueue(userId)
				cancelChallengesOf(userId)
				handleBattleDisconnect(userId)

				// Peut etre le passer en packet ?
				// broadcast({type: "USER_LEFT", userName: userName, userCount: getUserCount(), message: `${userName} left. ${getUserCount()} users online.`})
				broadcast(`${userName} left. ${getUserCount()} users online.`)
			}
		})
	})
}

export default websocket
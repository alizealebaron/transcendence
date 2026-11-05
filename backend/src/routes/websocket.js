/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* websocket.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 21:49:17 by rruiz           #+#    #+#              */
/* Updated: 2026/10/29 23:53:32 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { addSocket, removeSocket, getSockets, getOnlineUsers, getUserCount } from "../utils/connections.js"
import { sendChatMessage, getRoomHistory } from "../utils/chat.js"

const HEARTBEAT_INTERVAL = 30000 // 30 s

// Heartbeat : detecte les clients deconnectes sans evenement 'close'.
// Toutes les 30 s, chaque client encore vivant repond 'pong' et reste isAlive = true.
// S'il n'a pas repondu au ping precedent, on le coupe avec terminate().
// La fermeture declenche ensuite 'close' -> removeSocket() nettoie la Map des connexions.

// Construit un objet pour les erreurs.
function errorPacket(code, status) {
	return {type: "ERROR", code: code, status: status}
}

// envoie du packet vers le socket en question.
function sendPacket(socket, packet) {
	if (socket.readyState !== socket.OPEN) {
		return
	}

	try {
		socket.send(JSON.stringify(packet))
	} catch (e) {
		console.error('Error while sending packet: ', e)
	}
}

// Envoie le packet a tous les sockets du user, sauf au socket exclu si fourni.
function sendToUser(userId, packet, excludedSocket = null) {
	const sockets = getSockets(userId)
	for (const socket of sockets) {
		if (socket !== excludedSocket) {
			sendPacket(socket, packet)
		}
	}
}

// Envoie le packet à tous les sockets de tous les users, sauf au socket exclu si fourni.
function sendToUsers(userIds, packet, excludedSocket = null) {
	for (const userId of userIds) {
		sendToUser(userId, packet, excludedSocket)
	}
}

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
		sendPacket(socket, errorPacket(sent.code, sent.status))
		return
	}

	sendToUsers(sent.targetUserIds, sent.message, socket)
}

// Renvoie l'historique des messages d'une room.
async function handleHistoryPacket(socket, packet) {
	const history = await getRoomHistory(socket.user_id, packet)
	if (!history.ok) {
		sendPacket(socket, errorPacket(history.code, history.status))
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
	["HISTORY", handleHistoryPacket]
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
	server.addHook('onClose', async () => {
		clearInterval(heartbeat)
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

		socket.send(`Welcome! ${getUserCount()} users online.`)

		// Previent les autres seulement quand l'utilisateur passe en ligne.
		if (firstSocket) {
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
				broadcast(`${userName} left. ${getUserCount()} users online.`)
			}
		})
	})
}

export default websocket
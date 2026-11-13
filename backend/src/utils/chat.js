/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chat.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 21:49:13 by rruiz           #+#    #+#              */
/* Updated: 2026/11/12 13:59:58 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import { FriendStatut, RoomType } from "../../ORM/generated/prisma/index.js"
import result from "./return_result.js"
import { getOnlineUsers } from "./connections.js"
import {idCheck} from "./id_check.js"
import getFriendRelation from "./get_relation.js"

export const GLOBAL_ROOM_KEY = "global"

const MAX_CONTENT_LENGTH = 2000

// Fonction pour verifier si il existe une room de chat global, si non, la creer
export async function globalRoom() {
	const room = await prisma.chat_room.upsert({
		where: {
			room_key: GLOBAL_ROOM_KEY
		},
		create: {
			room_key: GLOBAL_ROOM_KEY,
			room_type: RoomType.GLOBAL
		},
		update: {}
	})

	return room
}

// Retourne la clé pour acceder au dm, c'est la methode la plus simple pour eviter les problemes.
function directRoomKey(userId, friendId) {
	const smallest = Math.min(userId, friendId)
	const biggest = Math.max(userId, friendId)

	return "dm:" + smallest + ":" + biggest
}

// Check si le contenu du message est valide. Check si il est une string, si il n'est pas juste composé d'espace et si il ne depasse pas la limite.
// Si on veut augmenter la limite, on doit augmenter la valeur de MAX_CONTENT_LENGTH et aussi le varChar dans la db.
function checkContent(content) {
	if (typeof content !== "string") {
		return result(false, 400, "Invalid field: content is required.")
	}

	const trimmed = content.trim()
	if (trimmed.length === 0) {
		return result(false, 400, "Invalid field: content must not be empty.")
	}

	if (trimmed.length > MAX_CONTENT_LENGTH) {
		return result(false, 400, "Invalid field: content must be at most 2000 characters.")
	}

	const checked = result(true, 200, "Valid content.")
	checked.msg_content = trimmed
	return checked
}

// Retourne la room de dm entre 2 joueurs ou la creer.
async function getOrCreateDmRoom(userId, friendId) {
	const roomKey = directRoomKey(userId, friendId)

	// Check si la room existe dans la db grace à sa clé. Si elle existe la retourne
	const existing = await prisma.chat_room.findUnique({
		where: {
			room_key: roomKey
		}
	})

	if (existing !== null) {
		return existing
	}

	// Creer la room avec la clé correspondante.
	try {
		const created = await prisma.chat_room.create({
			data: {
				room_key: roomKey,
				room_type: RoomType.DIRECT,
				users: {
					create: [
						{
							user_id: userId
						},
						{
							user_id: friendId
						},
					]
				}
			}
		})
		return created
	} catch (e) {
		// Sert uniquement le probleme de la creation simultané de la room par les 2 users.
		// C'est "difficile" à produire mais j'ai vu ça voila.
		// La si les 2 creer la room en meme temps, l'un va creer la room et l'autre n'auras pas d'erreur et continueras avec la ligne const existingRoom...
		if (e?.code !== "P2002") {
			throw e
		}
	}

	const existingRoom = await prisma.chat_room.findUnique({
		where: {
			room_key: roomKey
		}
	})
	return existingRoom
}

// Retourne si elle existe la room de chat global sinon une erreur.
async function findGlobalRoom() {
	const room = await prisma.chat_room.findUnique({
		where: {
			room_key: GLOBAL_ROOM_KEY
		}
	})
	if (room === null) {
		return result(false, 500, "Global room not found.")
	}

	const roomResult = result(true, 200, "Room found.")
	roomResult.room = room
	roomResult.targetUserIds = getOnlineUsers()
	return roomResult
}

// Retourne une dm room.
// La variable option sert à éviter qu'une simple lecture de l'historique crée une room DM vide dans la db.
// On ne crée la room que quand un message est réellement envoyé.
async function findDmRoom(senderId, friendId, options = {}) {
	const create = options.create ?? true

	if (!Number.isInteger(friendId)) {
		return result(false, 400, "Invalid field: to must be an integer.")
	}

	const idValid = await idCheck(friendId)
	if (!idValid.ok) {
		return idValid
	}

	if (senderId === friendId) {
		return result(false, 400, "You cannot send a message to yourself.")
	}

	const {requesterRelationState} = await getFriendRelation(senderId, friendId)
	if (requesterRelationState !== FriendStatut.FRIEND) {
		return result(false, 403, "You are not friends.")
	}

	let room
	if (create) {
		room = await getOrCreateDmRoom(senderId, friendId)
	} else {
		const roomKey = directRoomKey(senderId, friendId)
		room = await prisma.chat_room.findUnique({
			where: {
				room_key: roomKey
			}
		})
	}
	
	const roomResult = result(true, 200, "Room found.")
	roomResult.room = room
	roomResult.targetUserIds = [senderId, friendId]
	return roomResult
}

// Return la room pour envoyer le packet au bon endroit.
async function findRoom(senderId, packet) {
	if (packet.room === GLOBAL_ROOM_KEY) {
		return findGlobalRoom()
	}

	if (packet.to !== undefined) {
		return findDmRoom(senderId, packet.to)
	}

	return result(false, 400, "Invalid target: room or to is required.")
}

// Valide le message a envoyer, trouve la room ou l'envoyer, save le message dans la db et renvoie le packet pret à etre envoyer. 
export async function sendChatMessage(senderId, packet) {
	const checked = checkContent(packet.msg_content)
	if (!checked.ok) {
		return checked
	}
 
	const roomResult = await findRoom(senderId, packet)
	if (!roomResult.ok) {
		return roomResult
	}

	const room = roomResult.room

	let saved
	try {
		saved = await prisma.messages.create({
			data: {
				room_id: room.room_id,
				user_id: senderId,
				msg_content: checked.msg_content
			},
			select: {
				msg_id: true,
				msg_content: true,
				msg_created_at: true,
				user: {
					select: {
						user_id: true,
						user_name: true,
						user_avatar: true
					}
				}
			}
		})
	} catch (e) {
		return result(false, 500, e.message || "Message save failed.")
	}

	const message = {
		type: "MESSAGE",
		msg_id: saved.msg_id,
		room: room.room_key,
		room_type: room.room_type,
		user: saved.user,
		msg_content: saved.msg_content,
		msg_created_at: saved.msg_created_at
	}

	const sent = result(true, 200, "Message sent.")
	sent.message = message
	sent.targetUserIds = roomResult.targetUserIds
	return sent
}

// Choisit la room cible (room globale ou DM) en lecture seule, sans jamais créer de room.
async function findHistoryMessage(senderId, packet) {
	if (packet.room === GLOBAL_ROOM_KEY) {
		return findGlobalRoom()
	}

	if (packet.to !== undefined) {
		return findDmRoom(senderId, packet.to, {create: false})
	}

	return result(false, 400, "Invalid target: room or to is required.")
}

// Recupere les limit (variable) dernier messages de la room et renvoie l'historique.
// Si la room n'existe pas encore, renvoie une conv vide. 
export async function getRoomHistory(senderId, packet) {
	const roomResult = await findHistoryMessage(senderId, packet)
	if (!roomResult.ok) {
		return roomResult
	}

	// Si la room n'existe pas.
	if (roomResult.room === null) {
		const empty = result(true, 200, "History found.")
		empty.room = directRoomKey(senderId, packet.to)
		empty.room_type = RoomType.DIRECT
		empty.messages = []
		empty.hasMore = false
		empty.nextBefore = null
		return empty
	}

	const room = roomResult.room
	// Limit de message recuperés doit etre forcement superieur à 1 sinon il y auras une erreur plus tard.
	const rawLimit = packet.limit ?? 50
	if (!Number.isInteger(rawLimit) || rawLimit < 1 || rawLimit > 100) {
		return result(false, 400, "Invalid field: limit must be an integer between 1 and 100.")
	}

	// packet.before va servir a prendre les messages plus ancien à partir de lui.
	if (packet.before !== undefined && !Number.isInteger(packet.before)) {
		return result(false, 400, "Invalid field: before must be an integer.")
	}

	const limit = rawLimit

	let rows
	try {
		rows = await prisma.messages.findMany({
			where: {
				room_id: room.room_id,
				// Si before est dans le packet, recupere que les messages plus ancien.
				...(packet.before !== undefined ? { msg_id: { lt: packet.before } } : {})
			},
			orderBy: {
				msg_id: "desc"
			},
			// take: limit + 1 sert de "test" pour savoir si derriere il reste des messages.
			take: limit + 1,
			select: {
				msg_id: true,
				msg_content: true,
				msg_created_at: true,
				user: {
					select: {
						user_id: true,
						user_name: true,
						user_avatar: true
					}
				}
			}
		})
	} catch (e) {
		throw e
	}

	const hasMore = rows.length > limit
	// Vu qu'on a pris 1 message de plus (take: limit + 1), on le vire.
	// .reverse() pour remettre dans le bon ordre.
	const messages = rows.slice(0, limit).reverse()

	const history = result(true, 200, "History found.")
	history.room = room.room_key
	history.room_type = room.room_type
	history.messages = messages
	history.hasMore = hasMore
	// nextBefore corresponds au prochain before calculé grace a l'id du plus ancien message actuel.
	// En gros on peux s'en servir pour obtenir les messages encore + ancien.
	history.nextBefore = hasMore ? messages[0].msg_id : null
	return history
}
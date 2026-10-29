/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chat.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 21:49:13 by rruiz           #+#    #+#              */
/* Updated: 2026/10/29 23:53:25 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import { FriendStatut, RoomType } from "../../ORM/generated/prisma/index.js"
import result from "./return_result.js"
import { getOnlineUsers } from "./connections.js"
import idCheck from "./id_check.js"
import getFriendRelation from "./get_relation.js"

export const GLOBAL_ROOM_KEY = "global"

const MAX_CONTENT_LENGTH = 2000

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

function directRoomKey(userId, friendId) {
	const smallest = Math.min(userId, friendId)
	const biggest = Math.max(userId, friendId)

	return "dm:" + smallest + ":" + biggest
}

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
	checked.content = trimmed
	return checked
}

async function getOrCreateDmRoom(userId, friendId) {
	const roomKey = directRoomKey(userId, friendId)

	const existing = await prisma.chat_room.findUnique({
		where: {
			room_key: roomKey
		}
	})

	if (existing !== null) {
		return existing
	}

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

async function findDmRoom(senderId, friendId) {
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

	const room = await getOrCreateDmRoom(senderId, friendId)
	
	const roomResult = result(true, 200, "Room found.")
	roomResult.room = room
	roomResult.targetUserIds = [senderId, friendId]
	return roomResult
}

async function findRoom(senderId, packet) {
	if (packet.room === GLOBAL_ROOM_KEY) {
		return findGlobalRoom()
	}

	if (packet.to !== undefined) {
		return findDmRoom(senderId, packet.to)
	}

	return result(false, 400, "Invalid target: room or to is required.")
}

export async function sendChatMessage(senderId, packet) {
	const checked = checkContent(packet.content)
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
				content: checked.content
			},
			select: {
				msg_id: true,
				content: true,
				created_at: true,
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
		content: saved.content,
		created_at: saved.created_at
	}

	const sent = result(true, 200, "Message sent.")
	sent.message = message
	sent.targetUserIds = roomResult.targetUserIds
	return sent
}
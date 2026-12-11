/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* matchmaking_packet.js                             :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/11 10:57:03 by rruiz           #+#    #+#              */
/* Updated: 2026/12/11 10:57:21 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import { errorBattlePacket, sendPacket, sendToUser } from "../../utils/send.js"
import { isOnline } from "../../utils/connections.js"
import { isInBattle } from "../../utils/battle/battle.js"
import { getOutgoing } from "../../utils/battle/challenge/challenge.js"
import { teamCheckForChallenge } from "../../utils/battle/challenge/team_check.js"
import { joinQueue, leaveQueue, isQueued, getEntries, requeue } from "../../utils/battle/matchmaking/queue.js"
import { findMatches } from "../../utils/battle/matchmaking/matching.js"
import { startBattle, sendStartPackets } from "../../utils/battle/matchmaking/start_battle.js"
import { cancelChallengesOf } from "./challenge_packets.js"
import { handleBattleDisconnect, startTurnTimer } from "./battle_packets.js"

const TICK_INTERVAL_MS = 1000
const TEAM_ERROR_CODES = [400, 404, 409]

let tickRunning = false

function buildQueuedPacket(entry) {
	return {type: "MATCHMAKING_QUEUED", teamId: entry.teamId, joinedAt: entry.joinedAt}
}

function buildLeftPacket(reason) {
	return {type: "MATCHMAKING_LEFT", reason: reason}
}

async function readElo(userId) {
	try {
		const user = await prisma.user_showdown.findUnique({
			where: {user_id: userId},
			select: {user_elo: true}
		})
		return user?.user_elo ?? null
	} catch (e) {
		return null
	}
}

function canRequeue(entry) {
	return isOnline(entry.userId) && !isInBattle(entry.userId)
}

export async function handleMatchmakingJoin(socket, packet) {
	const userId = socket.user_id

	if (!Number.isInteger(packet.teamId)) {
		sendPacket(socket, errorBattlePacket(400, "packet.teamId must be an integer"))
		return
	}

	if (isInBattle(userId)) {
		sendPacket(socket, errorBattlePacket(409, "You are already in a battle."))
		return
	}

	if (isQueued(userId)) {
		sendPacket(socket, errorBattlePacket(409, "You are already in the queue."))
		return
	}

	if (getOutgoing(userId) !== undefined) {
		sendPacket(socket, errorBattlePacket(409, "You already have a pending challenge."))
		return
	}

	const teamCheck = await teamCheckForChallenge(userId, packet.teamId)
	if (!teamCheck.ok) {
		sendPacket(socket, errorBattlePacket(teamCheck.code, teamCheck.status))
		return
	}

	const elo = await readElo(userId)
	if (elo === null) {
		sendPacket(socket, errorBattlePacket(500, "Could not read your rating."))
		return
	}

	const stateChanged = isInBattle(userId) || isQueued(userId) || getOutgoing(userId) !== undefined
	if (stateChanged || !isOnline(userId)) {
		sendPacket(socket, errorBattlePacket(409, "State changed, please retry."))
		return
	}

	const entry = joinQueue(userId, packet.teamId, elo, socket.username, Date.now())
	if (entry === undefined) {
		sendPacket(socket, errorBattlePacket(409, "You are already in the queue."))
		return
	}

	sendToUser(userId, buildQueuedPacket(entry))
}

export async function handleMatchmakingLeave(socket) {
    const removed = leaveQueue(socket.user_id)
    if (removed === undefined) {
        sendPacket(socket, errorBattlePacket(409, "You are not in the queue."))
        return
    }

    sendToUser(socket.user_id, buildLeftPacket("left"))
}

function handleStartFailure(entryA, entryB, started) {
	const failedId = started.userIdError
	const teamProblem = TEAM_ERROR_CODES.includes(started.code)
	const failedEntry = [entryA, entryB].find((entry) => entry.userId === failedId)

	if (failedEntry !== undefined && teamProblem) {
		const otherEntry = failedEntry === entryA ? entryB : entryA

		sendToUser(failedEntry.userId, errorBattlePacket(started.code, started.status))
		sendToUser(failedEntry.userId, buildLeftPacket("team_invalid"))

		if (requeue(otherEntry, canRequeue)) {
			sendToUser(otherEntry.userId, buildQueuedPacket(otherEntry))
		}
		return
	}

	for (const entry of [entryA, entryB]) {
		if (requeue(entry, canRequeue)) {
			sendToUser(entry.userId, buildQueuedPacket(entry))
		}
	}
}

async function startMatch(entryA, entryB) {
	const bothOnline = isOnline(entryA.userId) && isOnline(entryB.userId)
	if (!bothOnline) {
		for (const entry of [entryA, entryB]) {
			if (requeue(entry, canRequeue)) {
				sendToUser(entry.userId, buildQueuedPacket(entry))
			}
		}
		return
	}

	const started = await startBattle(
		entryA.userId, entryA.username, entryA.teamId,
		entryB.userId, entryB.username, entryB.teamId,
		true
	)
	if (!started.ok) {
		handleStartFailure(entryA, entryB, started)
		return
	}

	cancelChallengesOf(entryA.userId, "in_battle")
	cancelChallengesOf(entryB.userId, "in_battle")
	startTurnTimer(started.battle)
	sendStartPackets(started.battle)

	for (const entry of [entryA, entryB]) {
		if (!isOnline(entry.userId)) {
			handleBattleDisconnect(entry.userId)
		}
	}
}

export async function runMatchmakingTick(now = Date.now()) {
	if (tickRunning) {
		return
	}

	tickRunning = true
	try {
		const entries = getEntries()
		const pairs = findMatches(entries, now)

		for (const [entryA, entryB] of pairs) {
			leaveQueue(entryA.userId)
			leaveQueue(entryB.userId)
		}

		for (const [entryA, entryB] of pairs) {
			try {
				await startMatch(entryA, entryB)
			} catch (e) {
				console.error("Matchmaking: failed to start a match:", e)
				for (const entry of [entryA, entryB]) {
					if (requeue(entry, canRequeue)) {
						sendToUser(entry.userId, buildQueuedPacket(entry))
					}
				}
			}
		}
	} finally {
		tickRunning = false
	}
}

export function startMatchmakingTick() {
	const timer = setInterval(() => {
		runMatchmakingTick().catch((e) => console.error("Matchmaking tick error:", e))
	}, TICK_INTERVAL_MS)
	timer.unref?.()

	return timer
}
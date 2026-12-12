/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* challenge_packets.js                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 10:29:39 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 17:42:34 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { errorBattlePacket, sendPacket, sendToUser } from "../../utils/send.js"
import { idCheck } from "../../utils/id_check.js"
import getFriendRelation from "../../utils/get_relation.js"
import { FriendStatut } from "../../../ORM/generated/prisma/index.js"
import { isOnline } from "../../utils/connections.js"
import { isInBattle, removeBattle } from "../../utils/battle/battle.js"
import { createChallenge, getChallenge, getIncoming, getOutgoing, isExpired, removeChallenge } from "../../utils/battle/challenge/challenge.js"
import { teamCheckForChallenge } from "../../utils/battle/challenge/team_check.js"
import { startTurnTimer } from "./battle_packets.js"
import { isQueued } from "../../utils/battle/matchmaking/queue.js"
import { startBattle, sendStartPackets } from "../../utils/battle/matchmaking/start_battle.js"

export function buildChallengeReceived(challenge, fromUsername = challenge.fromUsername) {
    return {
        type: "CHALLENGE_RECEIVED",
        challengeId: challenge.challengeId,
        from: { userId: challenge.fromId, username: fromUsername },
        expiresAt: challenge.expiresAt
    }
}

export function endChallenge(challengeId, packetType, reason) {
    const removed = removeChallenge(challengeId)
    if (removed === undefined) {
        return undefined
    }

    const packet = {
        type: packetType,
        challengeId: removed.challengeId,
        fromUserId: removed.fromId,
        toUserId: removed.toId,
        reason
    }

    sendToUser(removed.toId, packet)
    sendToUser(removed.fromId, packet)

    return removed
}

function checkChallengeState(fromId, toId) {
    if (isOnline(fromId) === false) {
        return { code: 409, status: "You are offline." }
    }

    if (isOnline(toId) === false) {
        return { code: 409, status: "User is offline." }
    }

    if (isQueued(fromId)) {
        return { code: 409, status: "You are in the matchmaking queue." }
    }

    if (isQueued(toId)) {
        return { code: 409, status: "User is in the matchmaking queue." }
    }

    if (isInBattle(fromId) || isInBattle(toId)) {
        return { code: 409, status: "A player is already in a battle." }
    }

    if (getOutgoing(fromId)) {
        return { code: 409, status: "You already have a pending challenge." }
    }

    return null
}

export function cancelChallengesOf(userId, reason = "disconnected") {
    const outgoing = getOutgoing(userId)
    if (outgoing !== undefined) {
        endChallenge(outgoing.challengeId, "CHALLENGE_CANCELLED", reason)
    }

    for (const incoming of getIncoming(userId)) {
        endChallenge(incoming.challengeId, "CHALLENGE_CANCELLED", reason)
    }
}

export async function handleChallengePackets(socket, packet) {
    const fromId = socket.user_id
    if (!Number.isInteger(packet.to)) {
        sendPacket(socket, errorBattlePacket(400, "packet.to must be an integer"))
        return
    }

    if (packet.to === fromId) {
        sendPacket(socket, errorBattlePacket(400, "You cannot challenge yourself."))
        return
    }

    const idToCheck = await idCheck(packet.to)
    if (!idToCheck.ok) {
        sendPacket(socket, errorBattlePacket(404, "User not found."))
        return 
    }

    const relation = await getFriendRelation(fromId, packet.to)
    if (relation.requesterRelationState !== FriendStatut.FRIEND) {
        sendPacket(socket, errorBattlePacket(403, "You are not friends."))
        return 
    }

    let checkState = checkChallengeState(fromId, packet.to)
    if (checkState !== null) {
        sendPacket(socket, errorBattlePacket(checkState.code, checkState.status))
        return
    }

    const teamCheck = await teamCheckForChallenge(fromId, packet.teamId)
    if (!teamCheck.ok) {
        sendPacket(socket, errorBattlePacket(teamCheck.code, teamCheck.status))
        return
    }

    checkState = checkChallengeState(fromId, packet.to)
    if (checkState !== null) {
        sendPacket(socket, errorBattlePacket(checkState.code, checkState.status))
        return
    }

    const challenge = createChallenge(fromId, packet.to, packet.teamId)
    if (challenge === undefined) {
        sendPacket(socket, errorBattlePacket(409, "You already have a pending challenge."))
        return
    }

    // Le socket du challenger disparait apres la creation : on garde son nom dans le defi pour pouvoir rejouer le paquet lors d'une reconnexion.
    challenge.fromUsername = socket.username

    const challengeReceived = buildChallengeReceived(challenge)

    const challengeSent = {
        type: "CHALLENGE_SENT",
        challengeId: challenge.challengeId,
        toUserId: challenge.toId,
        expiresAt: challenge.expiresAt
    }

    sendToUser(challenge.toId, challengeReceived)
    sendToUser(fromId, challengeSent)

    challenge.timeout = setTimeout(() => {
        endChallenge(challenge.challengeId, "CHALLENGE_EXPIRED", "expired")
    }, challenge.expiresAt - Date.now())

    // Si le timer est la seule activité restante, le processus peut s'arrêter. Il ne l'attends plus.
    challenge.timeout.unref?.()
}

export async function handleChallengeCancel(socket, packet) {
    const challenge = getChallenge(packet.challengeId)
    if (challenge === undefined) {
        sendPacket(socket, errorBattlePacket(404, "Challenge not found."))
        return
    }

    if (isExpired(challenge)) {
        sendPacket(socket, errorBattlePacket(409, "Challenge expired."))
        return
    }

    if (challenge.fromId !== socket.user_id) {
        sendPacket(socket, errorBattlePacket(403, "Only the challenger can cancel a challenge."))
        return
    }

    const removed = endChallenge(challenge.challengeId, "CHALLENGE_CANCELLED", "cancelled")
    if (removed === undefined) {
        sendPacket(socket, errorBattlePacket(409, "Challenge no longer available."))
        return
    }
}

export async function handleChallengeDecline(socket, packet) {
    const challenge = getChallenge(packet.challengeId)
    if (challenge === undefined) {
        sendPacket(socket, errorBattlePacket(404, "Challenge not found."))
        return
    }

    if (isExpired(challenge)) {
        sendPacket(socket, errorBattlePacket(409, "Challenge expired."))
        return
    }

    if (challenge.toId !== socket.user_id) {
        sendPacket(socket, errorBattlePacket(403, "Only the challenged player can decline."))
        return
    }

    const removed = endChallenge(challenge.challengeId, "CHALLENGE_DECLINED", "declined")
    if (removed === undefined) {
        sendPacket(socket, errorBattlePacket(409, "Challenge no longer available."))
        return
    }
}

export async function handleChallengeAccept(socket, packet) {
    const challenge = getChallenge(packet.challengeId)
    if (challenge === undefined) {
        sendPacket(socket, errorBattlePacket(404, "Challenge not found."))
        return
    }

    if (isExpired(challenge)) {
        sendPacket(socket, errorBattlePacket(409, "Challenge expired."))
        return
    }

    if (challenge.toId !== socket.user_id) {
        sendPacket(socket, errorBattlePacket(403, "Only the challenged player can accept."))
        return
    }

    if (!Number.isInteger(packet.teamId)) {
        sendPacket(socket, errorBattlePacket(400, "packet.teamId must be an integer"))
        return
    }

    if (isQueued(challenge.fromId) || isQueued(challenge.toId)) {
        sendPacket(socket, errorBattlePacket(409, "A player is in the matchmaking queue."))
        return
    }

    const started = await startBattle(challenge.fromId, challenge.fromUsername, challenge.fromTeamId, challenge.toId, socket.username, packet.teamId, false)
    if (!started.ok) {
        const challengerFailed = started.userIdError === challenge.fromId
        const teamGone = started.code === 404 || started.code === 409
        if (challengerFailed && teamGone) {
            endChallenge(challenge.challengeId, "CHALLENGE_CANCELLED", "challenger_team_invalid")
        }
        sendPacket(socket, errorBattlePacket(started.code, started.status))
        return
    }

    const removed = endChallenge(challenge.challengeId, "CHALLENGE_ACCEPTED", "accepted")
    if (removed === undefined) {
        removeBattle(started.battle.id)
        sendPacket(socket, errorBattlePacket(409, "Challenge no longer available."))
        return
    }

    cancelChallengesOf(challenge.fromId, "in_battle")
    cancelChallengesOf(challenge.toId, "in_battle")

    startTurnTimer(started.battle)
    sendStartPackets(started.battle)
}


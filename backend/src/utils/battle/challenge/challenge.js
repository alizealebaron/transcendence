/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* challenge.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 10:27:36 by rruiz           #+#    #+#              */
/* Updated: 2026/11/28 13:29:32 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { randomUUID } from "node:crypto"

const challenges =  new Map()
// 1min
const CHALLENGE_DEADLINE = 60000 * 1

export function createChallenge(fromId, toId, fromTeamId, now = Date.now()) {
    if (getOutgoing(fromId) !== undefined) {
        return undefined
    }

    const challengeId = randomUUID()
    const expiresAt = now + CHALLENGE_DEADLINE

    const challenge = {challengeId, fromId, toId, fromTeamId, expiresAt}
    challenges.set(challengeId, challenge)

    return challenge
}

export function getChallenge(challengeId) {
    return challenges.get(challengeId)
}

export function getOutgoing(userId) {
    for (const challenge of challenges.values()) {
        if (challenge.fromId === userId) {
            return challenge
        }
    }

    return undefined
}

export function getIncoming(userId) {
    const incomingChallenge = []
    for (const challenge of challenges.values()) {
        if (challenge.toId === userId) {
            incomingChallenge.push(challenge)
        }
    }

    return incomingChallenge
}

export function isExpired(challenge, now = Date.now()) {
    if (challenge === undefined || challenge === null || challenge.expiresAt === undefined) {
        return true
    }

    return now >= challenge.expiresAt
}

export function removeChallenge(challengeId) {
    const challenge = getChallenge(challengeId)
    if (challenge === undefined) {
        return undefined
    }

    challenges.delete(challengeId)
    return challenge
}

export function removeChallengesOf(userId) {
    const removed = []
    for (const challenge of challenges.values()) {
        if (challenge.fromId === userId || challenge.toId === userId) {
            removed.push(challenge)
        }
    }

    for (const challenge of removed) {
        challenges.delete(challenge.challengeId)
    }

    return removed
}
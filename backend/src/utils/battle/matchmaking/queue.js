/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* queue.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/10 14:16:19 by rruiz           #+#    #+#              */
/* Updated: 2026/12/11 09:49:51 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

const queue = new Map()

export function joinQueue(userId, teamId, elo, username, now = Date.now()) {
    if (queue.has(userId)) {
        return undefined
    }

    const entry = {userId, teamId, elo, username, joinedAt: now}
    queue.set(userId, entry)
    return entry
}

export function leaveQueue(userId) {
    const entry = queue.get(userId)
    if (entry === undefined) {
        return undefined
    }

    queue.delete(userId)
    return entry
}

export function requeue(entry, canRequeue = null) {
    if (queue.has(entry.userId)) {
        return false
    }

    if (canRequeue !== null && canRequeue(entry) === false) {
        return false
    }

    queue.set(entry.userId, entry)
    return true
}

export function isQueued(userId) {
    return queue.has(userId)
}

export function getEntries() {
    return Array.from(queue.values())
}

// Surtout utile pour mes tests
export function clearQueue() {
    queue.clear()
}

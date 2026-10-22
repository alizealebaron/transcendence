/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* connections.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 14:13:14 by rruiz           #+#    #+#              */
/* Updated: 2026/10/21 14:40:55 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

const connections = new Map()

export function addSocket(userId, socket) {
    let userSet = connections.get(userId)

    let wasOffline = false
    if (userSet === undefined) {
        connections.set(userId, new Set())
        userSet = connections.get(userId)
        wasOffline = true
    }

    userSet.add(socket)
    return wasOffline
}

export function removeSocket(userId, socket) {
    let userSet = connections.get(userId)

    if (userSet === undefined) {
        return false
    }

    if (!userSet.has(socket)) {
        return false
    }

    userSet.delete(socket)
    if (userSet.size == 0) {
        connections.delete(userId)
        return true
    }
    return false
}

export function getSockets(userId) {
    const userSet = connections.get(userId)

    if (userSet === undefined) {
        return []
    }

    const sockets = Array.from(userSet)
    return sockets
}

export function isOnline(userId) {
    const userSet = connections.get(userId)
    if (userSet === undefined || userSet.size === 0) {
        return false
    }
    return true
}

export function getOnlineUsers() {
    let onlineUser = []
    for (const [key, value] of connections) {
        if (value.size !== 0) {
            onlineUser.push(key)
        }
    }

    return onlineUser
}

export function getConnectionCount() {
    let connectionCount = 0

    for (const [key, value] of connections) {
        connectionCount += value.size
    }

    return connectionCount
}

export function getUserCount() {
    return connections.size
}

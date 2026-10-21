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

export function addSocker(userId, socket) {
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

export function getSockets() {
    
}

export function isOnline() {
    
}

export function getOnlineUsers() {
    
}

export function getConnectionCount() {
    
}

export function getUserCount() {
    
}
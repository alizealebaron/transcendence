/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* connections.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 14:13:14 by rruiz           #+#    #+#              */
/* Updated: 2026/10/26 23:08:07 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

// Stocke les sockets ouverts, regroupes par id utilisateur : Map<userId, Set<socket>>.
const connections = new Map()

// Ajoute un socket a un utilisateur.
// Retourne true si c'est sa premiere connexion.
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

// Retire un socket d'un utilisateur.
// Retourne true si c'etait son dernier socket.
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

// Retourne la liste des sockets d'un utilisateur (tableau vide s'il n'en a pas).
export function getSockets(userId) {
    const userSet = connections.get(userId)

    if (userSet === undefined) {
        return []
    }

    const sockets = Array.from(userSet)
    return sockets
}

// Indique si un utilisateur a au moins un socket ouvert.
export function isOnline(userId) {
    const userSet = connections.get(userId)
    if (userSet === undefined || userSet.size === 0) {
        return false
    }
    return true
}

// Retourne les ids de tous les utilisateurs connectes.
export function getOnlineUsers() {
    let onlineUser = []
    for (const [key, value] of connections) {
        if (value.size !== 0) {
            onlineUser.push(key)
        }
    }

    return onlineUser
}

// Retourne le nombre total de sockets ouverts (toutes sessions confondues).
export function getConnectionCount() {
    let connectionCount = 0

    for (const [key, value] of connections) {
        connectionCount += value.size
    }

    return connectionCount
}

// Retourne le nombre d'utilisateurs connectes (pas le nombre de sockets).
export function getUserCount() {
    return connections.size
}

// Ferme tous les sockets d'un utilisateur avec un code et une raison.
// La suppression de la Map se fait ensuite dans le handler 'close' du socket.
export function closeUserSockets(userId, code, reason) {
    const sockets = getSockets(userId)
    for (const socket of sockets) {
        socket.close(code, reason)
    }
}

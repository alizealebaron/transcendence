/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* send.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 14:01:08 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 13:13:44 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { getSockets } from "./connections.js"

// Construit un objet pour les erreurs.
export function errorPacket(code, status) {
    return {type: "ERROR", code: code, status: status}
}

export function errorChatPacket(code, status) {
    return {type: "CHAT_ERROR", code: code, status: status}
}

export function errorBattlePacket(code, status) {
    return {type: "BATTLE_ERROR", code: code, status: status}
}

// envoie du packet vers le socket en question.
export function sendPacket(socket, packet) {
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
export function sendToUser(userId, packet, excludedSocket = null) {
    const sockets = getSockets(userId)
    for (const socket of sockets) {
        if (socket !== excludedSocket) {
            sendPacket(socket, packet)
        }
    }
}

// Envoie le packet à tous les sockets de tous les users, sauf au socket exclu si fourni.
export function sendToUsers(userIds, packet, excludedSocket = null) {
    for (const userId of userIds) {
        sendToUser(userId, packet, excludedSocket)
    }
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battle_packets.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 14:16:52 by rruiz           #+#    #+#              */
/* Updated: 2026/11/26 14:17:00 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { getBattleByUser, handleAction, removeBattle } from "../../utils/battle/battle.js"
import { buildStatePackets, buildUpdatePackets } from "../../utils/battle/packets.js"
import { errorPacket, sendPacket, sendToUser } from "../../utils/send.js"


export async function handleBattleActionPacket(socket, packet) {
    const choice = {
        actionType: packet.actionType,
        slot: packet.slot ?? null,
        toIndex: packet.toIndex ?? null
    }
    
    const handled = handleAction(socket.user_id, choice)
    if (!handled.ok) {
        sendPacket(socket, errorPacket(handled.code, handled.status))
        return
    }
    
    if (!handled.resolved) {
        sendBattlePackets(buildStatePackets(handled.battle))
        return
    }
    
    sendBattlePackets(buildUpdatePackets(handled.battle, handled.events))

    if (handled.finished) {
        // djwaldkja (en gros, ici on va faire la requete prisma pour register la battle dans la db.)
        removeBattle(handled.battle.id)
    }
}

export async function handleBattleStatePacket(socket) {
    const foundBattle = getBattleByUser(socket.user_id)
    if (!foundBattle.ok) {
        sendPacket(socket, errorPacket(foundBattle.code, foundBattle.status))
        return
    }

    sendStateToSocket(socket, foundBattle.battle)
}

function sendBattlePackets(packets) {
    for (const entry of packets) {
        sendToUser(entry.userId, entry.packet)
    }
}

export function sendBattleState(socket) {
    const foundBattle = getBattleByUser(socket.user_id)
    if (!foundBattle.ok) {
        return
    }

    sendStateToSocket(socket, foundBattle.battle)
}

function sendStateToSocket(socket, battle) {
    const packet = buildStatePacketFor(battle, socket.user_id)
    if (packet === null) {
        return
    }

    sendPacket(socket, packet)
}

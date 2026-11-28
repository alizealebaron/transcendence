/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* packets.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 14:15:21 by rruiz           #+#    #+#              */
/* Updated: 2026/11/26 15:12:35 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { TURN_PHASE } from "./constant.js"
import { buildEventsView, buildPlayerView } from "./player.js"

// [{userId, packet}, ...]
export function buildStartPackets(battle) {
    return buildBattlePackets(battle, "BATTLE_START")
}

// idem, pour les deux joueurs
export function buildStatePackets(battle) {
    return buildBattlePackets(battle, "BATTLE_STATE")
}

// idem, avec events + view propres à chacun
export function buildUpdatePackets(battle, events) {
    return buildBattlePackets(battle, "BATTLE_UPDATE", events)
}

function buildPacket(battle, userId, type, events = null) {
    const view = buildPlayerView(battle, userId)
    if (!view.ok) {
        return null
    }

    const packet = {
        type: type,
        view: view.view
    }

    if (events !== null) {
        packet.events = buildEventsView(events, userId)
        packet.finished = battle.phase === TURN_PHASE.finished
    }

    return packet
}

function buildBattlePackets(battle, type, events = null) {
    const packets = []

    for (const player of battle.players) {
        const packet = buildPacket(battle, player.userId, type, events)
        if (packet === null) {
            continue
        }

        packets.push({userId: player.userId, packet: packet})
    }

    return packets
}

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

function buildBattlePackets(battle, type, events = null) {
    const packets = []

    for (const player of battle.players) {
        const userId = player.userId
        const view = buildPlayerView(battle, userId)

        if (!view.ok) {
            continue
        }

        const packet = {
            type: type,
            view: view.view
        }

        if (events !== null) {
            packet.turn = battle.turn
            packet.events = buildEventsView(events, userId)
            packet.finished = battle.phase === TURN_PHASE.finished
        }

        packets.push({userId: userId, packet: packet})
    }

    return packets
}
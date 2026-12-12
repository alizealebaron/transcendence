/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* start_battle.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/11 09:19:03 by rruiz           #+#    #+#              */
/* Updated: 2026/12/11 11:03:45 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { randomUUID } from "node:crypto"
import result from "../../return_result.js"
import { isInBattle, registerBattle } from "../battle.js"
import { createBattle } from "../create_battle.js"
import { loadTeam } from "../loader.js"
import { buildStartPackets } from "../packets.js"
import { sendToUser } from "../../send.js"

export async function startBattle(user1Id, user1Name, team1Id, user2Id, user2Name, team2Id, isRanked = false) {
    const team1 = await loadTeam(user1Id, team1Id)
    if (!team1.ok) {
        const response = result(false, team1.code, team1.status)
        response.userIdError = user1Id
        return response
    }

    const team2 = await loadTeam(user2Id, team2Id)
    if (!team2.ok) {
        const response = result(false, team2.code, team2.status)
        response.userIdError = user2Id
        return response
    }

    if (isInBattle(user1Id) || isInBattle(user2Id)) {
        return result(false, 409, "A player is already in a battle.")
    }

    const created = createBattle(randomUUID(), user1Id, team1.battleTeam, user2Id, team2.battleTeam, user1Name, user2Name, isRanked)
    if (!created.ok) {
        return created
    }

    const registered = registerBattle(created.battle)
    if (!registered.ok) {
        return result(false, registered.code, registered.status)
    }

    const started = result(true, 200, "Battle started.")
    started.battle = created.battle
    return started
}

export function sendStartPackets(battle) {
    for (const entry of buildStartPackets(battle)) {
        sendToUser(entry.userId, entry.packet)
    }
}
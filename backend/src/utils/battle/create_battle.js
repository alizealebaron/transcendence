/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* create_battle.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 09:53:01 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 16:11:44 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../return_result.js"
import { TURN_PHASE } from "./constant.js"

export function createBattle(id, user1Id, team1, user2Id, team2, user1Name = null, user2Name = null, isRanked = false) {
    if (user1Id === user2Id) {
        return result(false, 400, "You cannot fight against yourself.")
    }

    if (!Array.isArray(team1) || !Array.isArray(team2)) {
        return result(false, 400, "A team is not valid, team must be a list of pokemon.")
    }

    if (team1.length !== 6 || team2.length !== 6) {
        return result(false, 409, "A team is not valid.")
    }

// Note pour + tard possiblement: si un jour on réutilise une équipe déjà chargée pour deux combats, elles partageraient leurs PV.
// Pour eviter ça, on devras possiblement les cloner (structuredClone(obj)).

    const battle = {
        id: id,
        turn: 1,
        phase: TURN_PHASE.waitingActions,
        winner: null,
        deadline: null,
        disconnectTimer: null,
        disconnectDeadline: null,
        turnTimer: null,
        isRanked: isRanked,
        players: [
            {
                userId: user1Id,
                name: user1Name,
                team: team1,
                activeIndex: 0,
                action: null,
                mustSwitch: false,
                disconnectedAt: null,
                turnTimeout: 0
            },
            {
                userId: user2Id,
                name: user2Name,
                team: team2,
                activeIndex: 0,
                action: null,
                mustSwitch: false,
                disconnectedAt: null,
                turnTimeout: 0
            }
        ],

        log: []
    }

    const response = result(true, 200, "Battle created.")
    response.battle = battle
    return response
}


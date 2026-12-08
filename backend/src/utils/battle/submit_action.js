/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* submit_action.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 11:29:42 by rruiz           #+#    #+#              */
/* Updated: 2026/12/05 16:38:16 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../return_result.js"
import { TURN_PHASE, ACTIONS } from "./constant.js"

// Check si userId est dans le combat.
function playerIsInBattle(battle, userId) {
    for (const player of battle.players) {
        if (userId === player.userId) {
            const response = result(true, 200, "Player in battle.")
            response.player = player
            return response
        }
    }

    return result(false, 403, "Player is not in the battle.")
}

// Est ce qu'on peux changer de phase ? Check si les joueurs ont choisi leurs actions quand on les attends.
function getReady(battle) {
    if (battle.phase === TURN_PHASE.waitingActions) {
        return battle.players.every((player) => player.action !== null)
    }

    return battle.players.filter((player) => player.mustSwitch).every((player) => player.action !== null)
}

// Check si l'action envoyée par le user peut etre faites dans la battle en cours.
export function submitAction(battle, userId, action) {
    // Check si la phase est deja finie.
    if (battle.phase === TURN_PHASE.finished) {
        return result(false, 409, "Battle is finished.")
    }

    // Est ce que le user qui fait la demande d'action est dans le combat ?
    const inBattle = playerIsInBattle(battle, userId)
    if (!inBattle.ok) {
        return inBattle
    }
    const player = inBattle.player

    // Check de la forme de action.
    if (action === null || typeof action !== "object" || Array.isArray(action) || !Object.values(ACTIONS).includes(action.actionType)) {
        return result(false, 400, "Action must be an object with a valid actionType.")
    }
    if (player.action !== null) {
        return result(false, 409, "Action already submitted.")
    }

    // Est ce que l'action peut se faire ? Actuellement non modifiable a voir + tard.
    if (battle.phase === TURN_PHASE.forcedSwitch) {
        if (!player.mustSwitch) {
            return result(false, 409, "Only players forced to switch can act.")
        }
        if (action.actionType !== ACTIONS.switch) {
            return result(false, 409, "Only a switch is allowed during forced switch.")
        }
    } else if (battle.phase !== TURN_PHASE.waitingActions) {
        return result(false, 400, "Invalid battle phase.")
    }

    // ATTAQUE
    if (action.actionType === ACTIONS.move) {
        if (!Number.isInteger(action.slot)) {
            return result(false, 400, "Invalid move slot.")
        }

        const active = player.team[player.activeIndex]
        
        let hasUsableMove = false
        for (const move of active.moves) {
            if (move.pp > 0) {
                hasUsableMove = true
                break
            }
        }

        const move = active.moves.find((candidate) => candidate.slot === action.slot)
        if (hasUsableMove) {
            if (!move) {
                return result(false, 400, "Invalid move slot.")
            }
            if (move.pp <= 0) {
                return result(false, 400, "This move has no pp left.")
            }
    
            player.action = { actionType: ACTIONS.move, slot: action.slot }
        } else {
            player.action = { actionType: ACTIONS.struggle }
        }

    } else if (action.actionType === ACTIONS.struggle) {
        const active = player.team[player.activeIndex]
        const hasUsableMove = active.moves.some((move) => move.pp > 0)
        if (hasUsableMove) {
            return result(false, 400, "Struggle is only allowed when no move has PP left.")
        }

        player.action = { actionType: ACTIONS.struggle }
    } else {
        // SWITCH
        const toIndex = action.toIndex
        if (!Number.isInteger(toIndex) || toIndex < 0 || toIndex > 5 || toIndex >= player.team.length || toIndex === player.activeIndex) {
            return result(false, 400, "Invalid switch target.")
        }
        if (player.team[toIndex].isFainted) {
            return result(false, 400, "This pokemon is fainted.")
        }

        player.action = { actionType: ACTIONS.switch, toIndex }
    }

    const response = result(true, 200, "Action is valid.")
    response.ready = getReady(battle)
    return response
}

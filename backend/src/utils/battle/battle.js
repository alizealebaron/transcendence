/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battle.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/25 10:14:25 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 17:32:00 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../return_result.js"
import { submitAction } from "./submit_action.js"
import { resolveBattle } from "./resolve_turn.js"
import { EVENTS, TURN_PHASE } from "./constant.js"

const battleMap =  new Map()
const userBattle =  new Map()

export function registerBattle(battle) {
    if (!battle || battle.id === undefined || battle.id === null || !Array.isArray(battle.players) || battle.players.length !== 2) {
        return result(false, 400, "Invalid battle.")
    }

    const p1 = battle.players[0]
    const p2 = battle.players[1]

    if (p1.userId === p2.userId) {
        return result(false, 400, "You can't fight against yourself.")
    }

    if (userBattle.has(p1.userId) || userBattle.has(p2.userId)) {
        return result(false, 409, "A player is already in a battle.")
    }

    if (battleMap.has(battle.id)) {
        return result(false, 409, "Battle id already registered.")
    }

    battleMap.set(battle.id, battle)
    userBattle.set(p1.userId, battle.id)
    userBattle.set(p2.userId, battle.id)

    return result(true, 200, "Battle registered.")
}

export function getBattle(battleId) {
    const battle = battleMap.get(battleId)
    if (battle === undefined) {
        return result(false, 404, "Battle not found.")
    }

    const response = result(true, 200, "Battle found.")
    response.battle = battle
    return response
}

export function getBattleByUser(userId) {
    const battleId = userBattle.get(userId)
    if (battleId === undefined) {
        return result(false, 404, "Battle not found for this user.")
    }

    return getBattle(battleId)
}

export function isInBattle(userId) {
    return userBattle.has(userId)
}

export function removeBattle(battleId) {
    const battle = battleMap.get(battleId)
    if (battle === undefined) {
        return result(false, 404, "Battle not found.")
    }

    const u1 = battle.players[0].userId
    const u2 = battle.players[1].userId

    // Evite qu'un timer de deconnexion ne ressuscite un combat deja termine.
    if (battle.disconnectTimer) {
        clearTimeout(battle.disconnectTimer)
        battle.disconnectTimer = null
    }
    battle.disconnectDeadline = null

    if (battle.turnTimer) {
        clearTimeout(battle.turnTimer)
        battle.turnTimer = null
    }
    battle.deadline = null

    battleMap.delete(battleId)
    if (userBattle.get(u1) === battleId) {
        userBattle.delete(u1)
    }

    if (userBattle.get(u2) === battleId) {
        userBattle.delete(u2)
    }

    return result(true, 200, "Battle removed.")
}

export function handleAction(userId, choice, rng = Math.random) {
    const battleByUser = getBattleByUser(userId)
    if (!battleByUser.ok) {
        return battleByUser
    }

    const battle = battleByUser.battle

    const submittedAction = submitAction(battle, userId, choice)
    if (!submittedAction.ok) {
        submittedAction.battle = battle
        return submittedAction
    }

    const response = result(true, 200, "action handled.")
    response.battle = battle
    response.events = []
    response.resolved = false
    response.finished = false

    // Si on attends encore une reponse bah on peux pas jouer
    if (!submittedAction.ready) {
        return response
    }

    const resolvedAction = resolveBattle(battle, rng)
    if (!resolvedAction.ok) {
        resolvedAction.battle = battle
        return resolvedAction
    }

    response.events = resolvedAction.events
    response.resolved = true
    response.finished = battle.phase === TURN_PHASE.finished
    return response
}

export function finishBattle(battle, winnerPlayer, reason) {
    if (battle.phase === TURN_PHASE.finished) {
        return []
    }

    if (!winnerPlayer || !Number.isInteger(winnerPlayer.userId)) {
        return []
    }

    battle.phase = TURN_PHASE.finished
    battle.winner = winnerPlayer.userId

    for (const player of battle.players) {
        player.action = null
    }

    const events = [{
        turn: battle.turn,
        type: EVENTS.win,
        victory: winnerPlayer.userId,
        username: winnerPlayer.name,
        reason: reason
    }]
    battle.log.push(...events)
    return events
}

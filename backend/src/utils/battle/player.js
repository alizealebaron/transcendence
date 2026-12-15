/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* player.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/25 13:34:06 by rruiz           #+#    #+#              */
/* Updated: 2026/12/12 13:00:17 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../return_result.js"
import { EVENTS, TURN_PHASE } from "./constant.js"

// Vue d'un joueur donc c'est pokemon et des infos basiques sur la team adverse.
export function buildPlayerView(battle, userId) {
    let player
    let opponent
    if (userId === battle.players[0].userId){
        player = battle.players[0]
        opponent = battle.players[1]
    } else if (userId === battle.players[1].userId){
        player = battle.players[1]
        opponent = battle.players[0]
    } else {
        return result(false, 403, "Player not in battle.")
    }

    const active = player.team[player.activeIndex]
    const mustStruggle = battle.phase === TURN_PHASE.waitingActions && !active.isFainted && !active.moves.some((move) => move.pp > 0)

    const playerView = {
        batId: battle.id,
        turn: battle.turn,
        phase: battle.phase,
        deadline: battle.deadline,
        winner: battle.winner,
        you: {
            username: player.name,
            userId: player.userId,
            team: player.team.map(buildOwnPokemon),
            activeIndex: player.activeIndex,
            mustSwitch: player.mustSwitch,
            mustStruggle,
            action: player.action === null ? null : { ...player.action },
            turnTimeout: player.turnTimeout ?? 0
        },
        opponent: {
            username: opponent.name,
            userId: opponent.userId,
            ...buildOpponentTeam(opponent),
            hasPlayed: opponent.action !== null,
            turnTimeout: opponent.turnTimeout ?? 0
        }
    }

    const response = result(true, 200, "Player view.")
    response.view = playerView
    return response
}

// Équipe complète d'un joueur.
function buildOwnPokemon(pokemon) {
    return {
        id: pokemon.id ?? null,
        pkmId: pokemon.pkmId ?? null,
        name: pokemon.name ?? null,
        slot: pokemon.slot ?? null,

        types: [...(pokemon.types ?? [])],
        stats: { ...(pokemon.stats ?? {}) },

        maxHp: pokemon.maxHp ?? 0,
        hp: pokemon.hp ?? 0,
        percentHp: pokemon.maxHp > 0 ? pokemon.hp * 100 / pokemon.maxHp : 0,

        status: pokemon.status ?? null,
        isFainted: pokemon.isFainted ?? false,

        moves: (pokemon.moves ?? []).map((move) => ({
            ...move,
            description: move.description ?? move.atk_description ?? null
        })),

        ability: pokemon.ability ?? null,
        item: pokemon.item?.consumed ? null : (pokemon.item?.name ?? null),
        gender: pokemon.gender ?? null
    }
}

// Version publique d'un Pokémon adverse : nom, types, PV en %, statut, KO. Sans attaques, stats, talent ni objet.
function buildPublicPokemon(pokemon) {
    return {
        id: pokemon.id ?? null,
        pkmId: pokemon.pkmId ?? null,
        name: pokemon.name,
        types: [...(pokemon.types ?? [])],
        percentHp: pokemon.maxHp > 0 ? pokemon.hp * 100 / pokemon.maxHp : 0,
        status: pokemon.status,
        isFainted: pokemon.isFainted ?? false
    }
}

// Liste des 6 adverses : le Pokémon actif en détail public, les autres ont seulement nom + isFainted.
function buildOpponentTeam(opponent) {
    let oppoTeam = {activeIndex: opponent.activeIndex, team: []}
    for (const [index, pokemon] of opponent.team.entries()) {
        let actualPkm = {}

        if (oppoTeam.activeIndex === index) {
            actualPkm = buildPublicPokemon(pokemon)
        } else {
            actualPkm.name = pokemon.name ?? null
            actualPkm.id = pokemon.id ?? pokemon.pkm_mod_id ?? null
            actualPkm.pkmId = pokemon.pkmId ?? null
            actualPkm.isFainted = pokemon.isFainted ?? false
            actualPkm.percentHp = pokemon.maxHp > 0 ? pokemon.hp * 100 / pokemon.maxHp : 0
        }

        oppoTeam.team.push(actualPkm)
    }

    return oppoTeam
}

// Pourcentage de PV affiché à l'adversaire : entier, 1 % minimum tant qu'il est vivant.
function toPercent(hp, maxHp) {
    if (maxHp <= 0 || hp <= 0) {
        return 0
    }

    return Math.max(1, Math.round(hp * 100 / maxHp))
}

// Événements du tour tels que les voit un joueur donné.
// Son propre Pokémon garde les PV exacts, celui de l'adversaire est réduit en pourcentages.
export function buildEventsView(events, userId) {
    if (!Array.isArray(events)) {
        return []
    }

    return events.map((event) => buildEventView(event, userId))
}

function buildEventView(event, userId) {
    const viewEvent = {...event}

    if (event.type === EVENTS.win) {
        delete viewEvent.victory
        viewEvent.winner = event.victory ?? null
    }

    // Calcul pv reelement perdus, pas ceux calculé, le total perdu peut etre differents du nombre de degats.
    const isHpEvent = (event.type === EVENTS.move || event.type === EVENTS.recoil || event.type === EVENTS.heal || event.type === EVENTS.statusDamage) && typeof event.hpAfter === "number"
    if (!isHpEvent) {
        return viewEvent
    }

    const hpDelta = event.type === EVENTS.heal
        ? event.hpAfter - event.hpBefore
        : event.hpBefore - event.hpAfter
    const targetIsViewer = event.targetUserId === userId

    if (targetIsViewer) {
        viewEvent.amount = hpDelta
        return viewEvent
    }

    const percentBefore = toPercent(event.hpBefore, event.maxHp)
    const percentAfter = toPercent(event.hpAfter, event.maxHp)

    delete viewEvent.amount
    delete viewEvent.hpBefore
    delete viewEvent.hpAfter
    delete viewEvent.maxHp
    viewEvent.percentAfter = percentAfter
    viewEvent.amountPercent = event.type === EVENTS.heal
        ? percentAfter - percentBefore
        : percentBefore - percentAfter

    return viewEvent
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* items.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/14 10:41:22 by rruiz           #+#    #+#              */
/* Updated: 2026/12/15 10:12:00 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { TYPES, AILMENT, EVENTS } from "./constant.js"

const BOOST_TYPE_MULT = 1.2
const GEM_MULT = 1.5
const EXPERT_BELT_MULT = 1.2
const L_ORB_MULT = 1.3

const TYPE_BOOST_ITEMS = {
    "charcoal": TYPES.fire,
    "mystic-water": TYPES.water,
    "magnet": TYPES.electric,
    "miracle-seed": TYPES.grass,
    "never-melt-ice": TYPES.ice,
    "black-belt": TYPES.fighting,
    "poison-barb": TYPES.poison,
    "soft-sand": TYPES.ground,
    "sharp-beak": TYPES.flying,
    "twisted-spoon": TYPES.psychic,
    "silver-powder": TYPES.bug,
    "hard-stone": TYPES.rock,
    "spell-tag": TYPES.ghost,
    "dragon-fang": TYPES.dragon,
    "black-glasses": TYPES.dark,
    "metal-coat": TYPES.steel,
    "fairy-feather": TYPES.fairy,
    "silk-scarf": TYPES.normal
}

const GEM_ITEMS = {
    "fire-gem": TYPES.fire,
    "water-gem": TYPES.water,
    "electric-gem": TYPES.electric,
    "grass-gem": TYPES.grass,
    "ice-gem": TYPES.ice,
    "fighting-gem": TYPES.fighting,
    "poison-gem": TYPES.poison,
    "ground-gem": TYPES.ground,
    "flying-gem": TYPES.flying,
    "psychic-gem": TYPES.psychic,
    "bug-gem": TYPES.bug,
    "rock-gem": TYPES.rock,
    "ghost-gem": TYPES.ghost,
    "dragon-gem": TYPES.dragon,
    "dark-gem": TYPES.dark,
    "steel-gem": TYPES.steel,
    "fairy-gem": TYPES.fairy,
    "normal-gem": TYPES.normal
}

const RESIST_BERRIES = {
    "occa-berry": TYPES.fire,
    "passho-berry": TYPES.water,
    "wacan-berry": TYPES.electric,
    "rindo-berry": TYPES.grass,
    "yache-berry": TYPES.ice,
    "chople-berry": TYPES.fighting,
    "kebia-berry": TYPES.poison,
    "shuca-berry": TYPES.ground,
    "coba-berry": TYPES.flying,
    "payapa-berry": TYPES.psychic,
    "tanga-berry": TYPES.bug,
    "charti-berry": TYPES.rock,
    "kasib-berry": TYPES.ghost,
    "haban-berry": TYPES.dragon,
    "colbur-berry": TYPES.dark,
    "babiri-berry": TYPES.steel,
    "roseli-berry": TYPES.fairy,
    "chilan-berry": TYPES.normal
}

function hasUsableItem(pokemon, itemName = null) {
    if (!pokemon?.item || pokemon.item.consumed) return false
    if (itemName === null) return true
    return pokemon.item.name === itemName
}

export function consumeItem(pokemon) {
    if (!pokemon?.item) return null
    const itemName = pokemon.item.name
    pokemon.item.consumed = true
    return itemName
}

export function getItemOffensiveMult(attacker, move, effectiveness) {
    let mult = 1
    let lOrb = false
    let gemConsumed = null

    if (!attacker?.item || attacker.item.consumed) {
        return { mult, lOrb, gemConsumed }
    }

    const itemName = attacker.item.name

    const boostType = TYPE_BOOST_ITEMS[itemName]
    if (boostType && move?.type === boostType) {
        mult *= BOOST_TYPE_MULT
    }

    const gemType = GEM_ITEMS[itemName]
    if (gemType && move?.type === gemType) {
        mult *= GEM_MULT
        gemConsumed = itemName
    }

    if (itemName === "expert-belt" && effectiveness > 1) {
        mult *= EXPERT_BELT_MULT
    }

    if (itemName === "life-orb") {
        mult *= L_ORB_MULT
        lOrb = true
    }

    return { mult, lOrb, gemConsumed }
}

export function getItemDefensiveMult(defender, move, effectiveness) {
    let mult = 1
    let berryConsumed = null

    if (!defender?.item || defender.item.consumed) {
        return { mult, berryConsumed }
    }

    const itemName = defender.item.name
    const resistType = RESIST_BERRIES[itemName]

    if (resistType && move?.type === resistType) {
        const isChilan = itemName === "chilan-berry"
        if ((isChilan && move?.type === TYPES.normal) || (!isChilan && effectiveness > 1)) {
            mult *= 0.5
            berryConsumed = itemName
        }
    }

    return { mult, berryConsumed }
}

export function getLifeOrbRecoil(attacker, damageDealt) {
    if (!hasUsableItem(attacker, "life-orb")) return 0
    if (damageDealt <= 0) return 0
    return Math.max(1, Math.floor(attacker.maxHp / 10))
}

export function sitrusBerry(pokemon, events, turn, userId, username) {
    if (!hasUsableItem(pokemon, "sitrus-berry")) return 0
    if (pokemon.isFainted || pokemon.hp <= 0) return 0
    if (pokemon.hp > pokemon.maxHp / 2) return 0

    const before = pokemon.hp
    const heal = Math.max(1, Math.floor(pokemon.maxHp / 4))
    pokemon.hp = Math.min(pokemon.maxHp, pokemon.hp + heal)
    const healed = pokemon.hp - before
    consumeItem(pokemon)

    if (healed > 0 && Array.isArray(events)) {
        events.push({
            turn,
            type: EVENTS.heal,
            userId,
            username,
            pokemon: pokemon.name,
            targetUserId: userId,
            targetUsername: username,
            amount: healed,
            hpBefore: before,
            hpAfter: pokemon.hp,
            maxHp: pokemon.maxHp,
            reason: "sitrus-berry"
        })
    }

    return healed
}

export function lumBerry(pokemon, events, turn, userId, username) {
    if (!hasUsableItem(pokemon, "lum-berry")) return false
    if (pokemon.isFainted || pokemon.hp <= 0) return false
    if (!pokemon.status) return false

    const cured = pokemon.status
    pokemon.status = null
    pokemon.statusTurns = 0
    consumeItem(pokemon)

    if (Array.isArray(events)) {
        events.push({
            turn,
            type: EVENTS.status,
            userId,
            username,
            pokemon: pokemon.name,
            targetUserId: userId,
            targetUsername: username,
            status: cured,
            effectApplied: false,
            reason: "lum-berry"
        })
    }

    return true
}

export function applyEndOfTurnLeftovers(battle, events) {
    for (const player of battle.players) {
        const pokemon = player.team[player.activeIndex]
        if (!pokemon || pokemon.isFainted || pokemon.hp <= 0) continue

        if (hasUsableItem(pokemon, "leftovers") && pokemon.hp < pokemon.maxHp) {
            const before = pokemon.hp
            const heal = Math.max(1, Math.floor(pokemon.maxHp / 16))
            pokemon.hp = Math.min(pokemon.maxHp, pokemon.hp + heal)
            const healed = pokemon.hp - before
            if (healed > 0) {
                events.push({
                    turn: battle.turn,
                    type: EVENTS.heal,
                    userId: player.userId,
                    username: player.name,
                    pokemon: pokemon.name,
                    targetUserId: player.userId,
                    targetUsername: player.name,
                    amount: healed,
                    hpBefore: before,
                    hpAfter: pokemon.hp,
                    maxHp: pokemon.maxHp,
                    reason: "leftovers"
                })
            }
        }
    }
}

export function applyEndOfTurnOrbsAndSitrus(battle, events) {
    for (const player of battle.players) {
        const pokemon = player.team[player.activeIndex]
        if (!pokemon || pokemon.isFainted || pokemon.hp <= 0) continue

        sitrusBerry(pokemon, events, battle.turn, player.userId, player.name)
        if (pokemon.isFainted || pokemon.hp <= 0) continue

        // Flame Orb
        if (hasUsableItem(pokemon, "flame-orb") && pokemon.status === null) {
            const canBurn = !pokemon.types.includes(TYPES.fire)
                && ![41, 199, 270, 213, 273].includes(pokemon.abiId)
            if (canBurn) {
                pokemon.status = AILMENT.burn
                pokemon.statusTurns = 0
                events.push({
                    turn: battle.turn,
                    type: EVENTS.status,
                    userId: player.userId,
                    username: player.name,
                    pokemon: pokemon.name,
                    targetUserId: player.userId,
                    targetUsername: player.name,
                    status: AILMENT.burn,
                    effectApplied: true,
                    reason: "flame-orb"
                })
                lumBerry(pokemon, events, battle.turn, player.userId, player.name)
            }
        }

        if (hasUsableItem(pokemon, "toxic-orb") && pokemon.status === null) {
            const canPoison = !(pokemon.types.includes(TYPES.poison) || pokemon.types.includes(TYPES.steel))
                && ![17, 257, 213].includes(pokemon.abiId)
            if (canPoison) {
                pokemon.status = AILMENT.poison
                pokemon.statusTurns = 0
                events.push({
                    turn: battle.turn,
                    type: EVENTS.status,
                    userId: player.userId,
                    username: player.name,
                    pokemon: pokemon.name,
                    targetUserId: player.userId,
                    targetUsername: player.name,
                    status: AILMENT.poison,
                    effectApplied: true,
                    reason: "toxic-orb"
                })
                lumBerry(pokemon, events, battle.turn, player.userId, player.name)
            }
        }
    }
}

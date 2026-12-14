/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* damage.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/20 16:47:39 by rruiz           #+#    #+#              */
/* Updated: 2026/12/14 14:24:19 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { AILMENT } from "./constant.js";
import { LEVEL } from "./stats.js"
import { getWeaknessMultiplier } from "./type_charts.js"
import { getItemDefensiveMult, getItemOffensiveMult } from "./items.js"

function getRoll(rng) {
    return 85 + Math.floor(rng() * 16)
}

// Arrondi comme dans les jeux Pokémon (arrondit à l'inférieur sur .5 exactement, sinon au plus proche). (Calcule recuperer de pokemon showdown)
function round(value) {
    return value % 1 > 0.5 ? Math.ceil(value) : Math.floor(value);
}

export function calculateDamage(attacker, move, defender, options = {}, isStruggle = false) {
    const {
        rng = Math.random,
        roll = getRoll(rng),
        isCrit = false,
        isBurned = attacker.status === AILMENT.burn,
        isFreeze = attacker.status === AILMENT.freeze
    } = options

    if (move.category === "status" || !move.power) {
        return {outcome: 'non-damaging', amount: 0}
    }

    let isPhysical
    if (move.category === 'physical'){
        isPhysical = true
    } else {
        isPhysical = false
    }

    const atkStat = isPhysical ? attacker.stats.atk : attacker.stats.spatk
	const defStat = isPhysical ? defender.stats.def : defender.stats.spdef

    let effectiveness
    let stab
    if (isStruggle === true) {
        effectiveness = 1
        stab = 1
    } else {
        effectiveness = getWeaknessMultiplier(move.type, defender.types)
        if (effectiveness === 0) {
            return { outcome: 'immune', amount: 0, effectiveness: 0, reason: 'type' }
        }

        stab = attacker.types.includes(move.type) ? 1.5 : 1
    }

    const levelFactor = Math.floor((2 * LEVEL) / 5 + 2)
    let damage = Math.floor(Math.floor((levelFactor * move.power * atkStat) / defStat) / 50) + 2

    // Ordre de l'application des mult: crit -> le roll -> STAB -> efficacité -> brulure comme dans Champions.
    if (isCrit) {
        damage = round(damage * 1.5)
    }
    damage = Math.floor((damage * roll) / 100)

    if (stab !== 1) {
        damage = round(damage * stab)
    }
    damage = Math.floor(damage * effectiveness)

    // Items (boost attaquant / réduction défenseur)
    let itemInfo = { lifeOrb: false, gemConsumed: null, berryConsumed: null }
    if (isStruggle !== true) {
        const offensive = getItemOffensiveMult(attacker, move, effectiveness)
        if (offensive.mult !== 1) {
            damage = round(damage * offensive.mult)
        }

        const defensive = getItemDefensiveMult(defender, move, effectiveness)
        if (defensive.mult !== 1) {
            damage = round(damage * defensive.mult)
        }

        // On expose l'info pour resolve_turn (recul Life Orb / conso déjà faite)
        itemInfo = { lifeOrb: offensive.lOrb, gemConsumed: offensive.consumed, berryConsumed: defensive.consumed }
    }

    if (isPhysical && isBurned) {
        damage = round(damage * 0.5)
    }

    if (!isPhysical && isFreeze) {
        damage = round(damage * 0.5)
    }

    return {outcome: 'damage', amount: Math.max(1, damage), effectiveness: effectiveness, isCrit: isCrit, item: itemInfo}
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* builder.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/21 13:54:09 by rruiz           #+#    #+#              */
/* Updated: 2026/12/12 10:52:44 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { calculateHp, calculateStat, getNatureMultiplier } from "./stats.js"

function resolveGender(modGender, speciesGender) {
    if (modGender) {
        return modGender
    }

    if (typeof speciesGender !== 'string') {
        return null
    }

    try {
        const genders = JSON.parse(speciesGender)
        if (Array.isArray(genders) && genders.length > 0) {
            return genders[0]
        }
    } catch (e) {
        // JSON de genre invalide : sans effet sur le combat.
    }

    return null
}

export function buildBattlePokemon(data) {
    const pkm = data.pkm

    const ev = {
        pv: data.pkm_ev_pv ?? 0,
        atk: data.pkm_ev_atk ?? 0,
        def: data.pkm_ev_def ?? 0,
        spatk: data.pkm_ev_spatk ?? 0,
        spdef: data.pkm_ev_spdef ?? 0,
        spd: data.pkm_ev_spd ?? 0
    }

    const natUp = data.nature?.nat_up ?? null
    const natDown = data.nature?.nat_down ?? null
    const multiplier = (statKey) => getNatureMultiplier(statKey, natUp, natDown)

    const maxHp = calculateHp(pkm.pkm_pv, ev.pv)

    const moves = (data.attacks ?? []).map((link) => {
        const attack = link.atk ?? {}
        const pp = attack.atk_pp ?? 0

        return {
            slot: link.atk_slot ?? null,
            id: attack.atk_id ?? null,
            name: attack.atk_name ?? '',
            type: attack.type?.type_name ?? null,
            power: attack.atk_power ?? null,
            category: attack.atk_category ?? 'status',
            accuracy: attack.atk_precision ?? null,
            priority: attack.atk_priority ?? 0,
            pp: pp,
            maxPp: pp,
            description: attack.atk_description ?? null,
            atk_drain: attack.atk_drain ?? 0,
            atk_healing: attack.atk_healing ?? 0,
            ailment: attack.atk_ailment ?? null,
            ailment_chance: attack.atk_ailment_chance ?? 0,
            effect_prob: attack.atk_effect_prob ?? 0
        }
    })

    const item = data.object ? {
            id: data.object.obj_id,
            name: data.object.obj_name,
            category: data.object.obj_category ?? null,
            attributes: data.object.obj_attributes ?? null,
            consumed: false
        } : null

    return {
        id: data.pkm_mod_id,
        pkmId: pkm.pkm_id,
        name: pkm.pkm_name,
        slot: data.pkm_slot,

        types: (pkm.types ?? [])
            .map((link) => link.type?.type_name)
            .filter(Boolean),

        stats: {
            atk: calculateStat(pkm.pkm_atk, ev.atk, multiplier('atk')),
            def: calculateStat(pkm.pkm_def, ev.def, multiplier('def')),
            spatk: calculateStat(pkm.pkm_spatk, ev.spatk, multiplier('spatk')),
            spdef: calculateStat(pkm.pkm_spdef, ev.spdef, multiplier('spdef')),
            speed: calculateStat(pkm.pkm_spd, ev.spd, multiplier('speed'))
        },

        maxHp: maxHp,
        hp: maxHp,

        status: null,
        isFainted: false,
        statusTurns: 0,

        moves: moves,

        ability: data.ability?.abi_name ?? null,
        abiId: data.ability?.abi_id ?? null,
        item: item,
        gender: resolveGender(data.pkm_gender, pkm.pkm_gender)
    }
}

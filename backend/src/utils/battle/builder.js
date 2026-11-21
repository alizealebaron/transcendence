/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* builder.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/21 13:54:09 by rruiz           #+#    #+#              */
/* Updated: 2026/11/21 17:29:10 by rruiz           ###   ########.fr       */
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
            maxPp: pp
        }
    })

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

        moves: moves,

        ability: data.ability?.abi_name ?? null,
        item: data.object?.obj_name ?? null,
        gender: resolveGender(data.pkm_gender, pkm.pkm_gender)
    }
}


// const obj = {
//     pkm_mod_id: 1,
//     pkm_slot: 1,
//     pkm_gender: null,
//     pkm_ev_pv: 0,
//     pkm_ev_atk: 0,
//     pkm_ev_def: 0,
//     pkm_ev_spatk: 0,
//     pkm_ev_spdef: 0,
//     pkm_ev_spd: 0,
//     nature: { nat_up: null, nat_down: null },
//     ability: { abi_name: 'sand-veil' },
//     object: null,
//     pkm: {
//         pkm_id: 445,
//         pkm_name: 'garchomp',
//         pkm_gender: '["MALE","FEMALE"]',
//         pkm_pv: 108,
//         pkm_atk: 130,
//         pkm_def: 95,
//         pkm_spatk: 80,
//         pkm_spdef: 85,
//         pkm_spd: 102,
//         types: [
//             { type: { type_name: 'dragon' } },
//             { type: { type_name: 'ground' } }
//         ]
//     },
//     attacks: [
//         {
//             atk_slot: 1,
//             atk: {
//                 atk_id: 1,
//                 atk_name: 'earthquake',
//                 atk_power: 100,
//                 atk_category: 'physical',
//                 atk_precision: 100,
//                 atk_priority: 0,
//                 atk_pp: 10,
//                 type: { type_name: 'ground' }
//             }
//         },
//         {
//             atk_slot: 2,
//             atk: {
//                 atk_id: 2,
//                 atk_name: 'protect',
//                 atk_power: null,
//                 atk_category: 'status',
//                 atk_precision: null,
//                 atk_priority: 4,
//                 atk_pp: null,
//                 type: { type_name: 'normal' }
//             }
//         }
//     ]
// }

// try {
//     console.log(buildBattlePokemon(obj))
// } catch (e) {
//     console.error(e)
// }
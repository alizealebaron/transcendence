/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* pokemon_validator.js                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 12:52:03 by rruiz           #+#    #+#              */
/* Updated: 2026/11/13 16:24:30 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import result from "./return_result.js"

export async function duplicateValidator(teamId, pkmId) {
    let exist
    try {
        exist = await prisma.pokemon_modification.findFirst({
            where: {
                team_id: teamId,
                pkm_id: pkmId
            },
            select: {
                pkm_mod_id: true
            }
        })
    } catch (e) {
        // return result(false, 500, "Error while checking for Pokémon duplication.")
        return result(false, 500, e.message)
    }

    if (exist !== null) {
        return result(false, 409, "Pokemon is already in the team.")
    }

    return result(true, 200, "Pokemon is not in the team.")
}

export async function genderValidator(pkmId, gender) {
    if (typeof(gender) !== 'string' || gender.length === 0) {
        return result(false, 400, "Error, gender is requiered.")
    }

    let pkmGender
    try {
        pkmGender = await prisma.pokemon.findUnique({
            where: {
                pkm_id:pkmId
            },
            select: {
                pkm_gender: true
            }
        })
    } catch (e) {
        return result(false, 500, "Pokemon lookup failed.")
    }

    if (pkmGender === null) {
        return result(false, 404, "Pokemon not found.")
    }

    let genders
    try {
        genders = JSON.parse(pkmGender.pkm_gender)
    } catch (e) {
        return result(false, 500, "Pokemon gender data is invalid.")
    }

    if (!Array.isArray(genders) || !genders.includes(gender)) {
        return result(false, 404, "Error, gender must be between MALE, FEMALE and GENDERLESS.")
    }

    return result(true, 200, "Gender is good.")
}

export async function abilityValidator(pkmId, abiId) {
    if (!Number.isInteger(abiId)) {
        return result(false, 400, "Ability id must be an integer.")
    }

    let abilities
    try {
        abilities = await prisma.link_pkm_abi.findFirst({
            where: {
                pkm_id: pkmId,
                abi_id: abiId 
            }
        })
    } catch (e) {
        return result(false, 500, "Ability lookup failed.")
    }

    if (abilities === null) {
        return result(false, 400, "The Pokémon cannot have this ability.")
    }

    return result(true, 200, "Ability is good.")
}

export async function attacksValidator(pkmId, attacks) {
    if (!Array.isArray(attacks) || attacks.length === 0) {
        return result(false, 400, "At least one attack is required.")
    }

    if (attacks.length > 4) {
        return result(false, 400, "To many attacks in body.")
    }

    const uniqueAttacks = [];
    for (let i = 0; i < attacks.length; i++) {
        if (!Number.isInteger(attacks[i])) {
            return result(false, 400, "Each attack id must be an integer.")
        }
        if (uniqueAttacks.includes(attacks[i])) {
            return result(false, 400, "The same attack cannot be present two time in moveset.")
        }
        uniqueAttacks.push(attacks[i]);
    }

    let count
    try {
        count = await prisma.link_atk_pkm.count({
            where: {
                pkm_id: pkmId,
                atk_id: {
                    in: uniqueAttacks
                }
            }
        })
    } catch (e) {
        return result(false, 500, "Attack lookup failed.")
    }

    if (count !== uniqueAttacks.length) {
        return result(false, 400, "The Pokémon cannot have this attack.")
    }

    return result(true, 200, "Move set is good.")
}

export async function evValidator(evs) {
    const evKey = ["pv", "atk", "def", "spatk", "spdef", "spd"]

    if (typeof evs !== "object" || evs === null || Array.isArray(evs)) {
        return result(false, 400, "evs must be an object.")
    }

    let evTotal = 0
    for (const [ev, value] of Object.entries(evs)) {
        if (!evKey.includes(ev)) {
            return result(false, 400, `Bad ev name (${ev}) in evs.`)
        }
        if (!Number.isInteger(value)) {
            return result(false, 400, "Ev must be an integer.")
        }
        if (value < 0 || value > 32) {
            return result(false, 400, "Ev value must be between 0 and 32.")
        }
        evTotal += value
    }

    if (evTotal > 66) {
        return result(false, 400, "The total number of EVs is capped at 66.")
    }

    return result(true, 200, "Ev is good")
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* pokemon_validator.js                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 12:52:03 by rruiz           #+#    #+#              */
/* Updated: 2026/11/18 15:50:09 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import result from "./return_result.js"
import { pkmIdCheck } from "./id_check.js"
import { isProvided } from "./validators.js"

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
        return result(false, 500, "Error while checking for Pokémon duplication.")
    }

    if (exist !== null) {
        return result(false, 409, "Pokemon is already in the team.")
    }

    return result(true, 200, "Pokemon is not in the team.")
}

export async function genderValidator(pkmId, gender) {
    if (typeof(gender) !== 'string' || gender.length === 0) {
        return result(false, 400, "Error, gender must be a non empty string.")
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
        return result(false, 400, "This pokemon cannot have this gender.")
    }

    return result(true, 200, "Gender is valid.")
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
        return result(false, 400, "This Pokémon cannot have this ability.")
    }

    return result(true, 200, "Ability is valid.")
}

export async function attacksValidator(pkmId, attacks) {
    if (!Array.isArray(attacks)) {
        return result(false, 400, "Attacks must be an array.")
    }

    if (attacks.length > 4) {
        return result(false, 400, "Error, a moveset cannot contain more than 4 attacks.")
    }

    const uniqueAttacks = [];
    for (let i = 0; i < attacks.length; i++) {
        if (!Number.isInteger(attacks[i])) {
            return result(false, 400, "Each attack id must be an integer.")
        }
        if (uniqueAttacks.includes(attacks[i])) {
            return result(false, 400, "The same attack cannot appear twice in a moveset.")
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
        return result(false, 400, "This Pokemon cannot learn one of these attacks.")
    }

    return result(true, 200, "Moveset is valid.")
}

export async function evValidator(evs) {
    const evKey = ["pv", "atk", "def", "spatk", "spdef", "spd"]

    if (typeof evs !== "object" || evs === null || Array.isArray(evs)) {
        return result(false, 400, "Evs must be an object.")
    }

    let evTotal = 0
    for (const [ev, value] of Object.entries(evs)) {
        if (!evKey.includes(ev)) {
            return result(false, 400, `Unknown ev name in evs.`)
        }
        if (!Number.isInteger(value)) {
            return result(false, 400, "Each ev must be an integer.")
        }
        if (value < 0 || value > 32) {
            return result(false, 400, "Ev value must be between 0 and 32.")
        }
        evTotal += value
    }

    if (evTotal > 66) {
        return result(false, 400, "The total of evs cannot exceed 66.")
    }

    return result(true, 200, "Evs are valid.")
}

export async function natureValidator(natId) {
    if (!Number.isInteger(natId)) {
        return result(false, 400, "Nature id must be an integer.")
    }

    let nature
    try {
        nature = await prisma.pokemon_nature.findUnique({
            where: {
                nat_id: natId
            }
        })
    } catch (e) {
        return result(false, 500, "Nature lookup failed.")
    }

    if (nature === null) {
        return result(false, 404, "Nature not found.")
    }

    return result(true, 200, "Nature is valid.")
}

export async function objValidator(objId) {
    if (!Number.isInteger(objId)) {
        return result(false, 400, "Object id must be an integer.")
    }

    let obj
    try {
        obj = await prisma.pokemon_object.findUnique({
            where: {
                obj_id: objId
            }
        })
    } catch (e) {
        return result(false, 500, "Object lookup failed.")
    }

    if (obj === null) {
        return result(false, 404, "Object not found.")
    }

    return result(true, 200, "Object is valid.")
}

export async function checkPokemonContent(pokemon) {
    const errors = []

    const idCheck = await pkmIdCheck(pokemon.pkm_id)
    if (!idCheck.ok) {
        const unknownPokemon = result(false, 400, "Pokemon validation failed.")
        unknownPokemon.errors = [idCheck.status]
        return unknownPokemon
    }

    if (isProvided(pokemon.gender)) {
        const genderCheck = await genderValidator(pokemon.pkm_id, pokemon.gender)
        if (!genderCheck.ok) {
            errors.push(genderCheck.status)
        }
    }

    if (isProvided(pokemon.abi_id)) {
        const abilityCheck = await abilityValidator(pokemon.pkm_id, pokemon.abi_id)
        if (!abilityCheck.ok) {
            errors.push(abilityCheck.status)
        }
    }

    if (isProvided(pokemon.attacks)) {
        const attackCheck = await attacksValidator(pokemon.pkm_id, pokemon.attacks)
        if (!attackCheck.ok) {
            errors.push(attackCheck.status)
        }
    }

    if (isProvided(pokemon.evs)) {
        const evCheck = await evValidator(pokemon.evs)
        if (!evCheck.ok) {
            errors.push(evCheck.status)
        }
    }

    if (isProvided(pokemon.nat_id)) {
        const natCheck = await natureValidator(pokemon.nat_id)
        if (!natCheck.ok) {
            errors.push(natCheck.status)
        }
    }

    if (isProvided(pokemon.obj_id)) {
        const objCheck = await objValidator(pokemon.obj_id)
        if (!objCheck.ok) {
            errors.push(objCheck.status)
        }
    }

    if (errors.length > 0) {
        const response = result(false, 400, "Pokemon validation failed.")
        response.errors = errors
        return response
    }

    return result(true, 200, "pokemon is good.")
}
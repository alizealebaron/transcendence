/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* teams_helper.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 10:15:38 by rruiz           #+#    #+#              */
/* Updated: 2026/11/21 17:37:17 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "./return_result.js"
import { isProvided } from "./validators.js"
import prisma from "../lib/prisma.js"

export const TEAM_SIZE = 6

export function checkPokemonsBody(pokemons, minItems) {
    if (!Array.isArray(pokemons)) {
        return result(false, 400, "pokemons must be an array.")
    }

    if (pokemons.length > TEAM_SIZE) {
        return result(false, 400, "pokemons cannot contain more than 6 pokemon.")
    }

    if (pokemons.length < minItems) {
        return result(false, 400, "pokemons cannot be empty.")
    }

    const ids = new Set()
    for (const [index, pokemon] of pokemons.entries()) {
        const slot = index + 1
        if (typeof pokemon !== "object" || pokemon === null || Array.isArray(pokemon)) {
            return slotError(slot, "Each pokemon must be an object.")
        }

        if (!Number.isInteger(pokemon.pkm_id)) {
            return slotError(slot, "pokemon.pkm_id must be an integer.")
        }

        ids.add(pokemon.pkm_id)
    }

    if (ids.size !== pokemons.length) {
        return result(false, 409, "The same pokemon appears twice in the body.")
    }

    return result(true, 200, "pokemons body is valid.")
}

export function buildPokemonData(teamId, pokemon, slot) {
    const data = {
        team_id: teamId,
        pkm_id: pokemon.pkm_id,
        pkm_slot: slot
    }

    if (isProvided(pokemon.gender)) {
        data.pkm_gender = pokemon.gender
    }

    if (isProvided(pokemon.abi_id)) {
        data.abi_id = pokemon.abi_id
    }

    if (isProvided(pokemon.nat_id)) {
        data.nat_id = pokemon.nat_id
    }

    if (isProvided(pokemon.obj_id)) {
        data.obj_id = pokemon.obj_id
    }

    const evs = {
        pv: "pkm_ev_pv",
        atk: "pkm_ev_atk",
        def: "pkm_ev_def",
        spatk: "pkm_ev_spatk",
        spdef: "pkm_ev_spdef",
        spd: "pkm_ev_spd"
    }

    if (isProvided(pokemon.evs)) {
        for (const [name, evName] of Object.entries(evs)) {
            const evValue = pokemon.evs[name]
            if (evValue !== undefined) {
                data[evName] = evValue
            }
        }
    }

    const hasAttacks = (Array.isArray(pokemon.attacks) && pokemon.attacks.length > 0)
    if (hasAttacks) {
        data.attacks = {
            create: pokemon.attacks.map((atkId, attackIndex) => ({
                atk_id: atkId,
                atk_slot: attackIndex + 1
            }))
        }
    }

    return data
}

export async function createPokemons(tx, teamId, pokemons, slots) {
    const created = []

    for (const [index, pokemon] of pokemons.entries()) {
        const data = buildPokemonData(teamId, pokemon, slots[index])
        const modification = await tx.pokemon_modification.create({
            data,
            include: {
                pkm: true,
                attacks: true
            }
        })
        created.push(modification)
    }

    return created
}

export function isConflictError(error) {
    const code = error?.code
    return code === 409 || code === "P2002" || code === "P2034"
}

function slotError(slot, message) {
    const response = result(false, 400, "Pokemon validation failed.")
    response.errors = {[slot]: [message]}
    return response
}

export async function checkTeamValidity(userId, teamId) {
    let checkTeamValidity
    try {
        checkTeamValidity = await prisma.team.findFirst({
            where: {
                user_id: userId,
                team_id: teamId
            },
            select: {
                team_is_valid: true
            }
        })
    } catch (e) {
        console.log(e)
        return result(false, 500, "Error during team validity lookup.")
    }

    if (checkTeamValidity === null) {
        return result(false, 200, "Team not found.")
    }

    if (!checkTeamValidity.team_is_valid) {
        return result(false, 409, "Team is not valid.")
    }

    return result(true, 200, "Team is valid.")
}

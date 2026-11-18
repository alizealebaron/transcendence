/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* teams_helper.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 10:15:38 by rruiz           #+#    #+#              */
/* Updated: 2026/11/18 12:51:34 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "./return_result.js"
import { pkmIdCheck } from "./id_check.js"
import { abilityValidator, attacksValidator, evValidator, genderValidator, natureValidator, objValidator } from "./pokemon_validator.js"
import { isPromise } from "util/types"
import { isProvided } from "./validators.js"

export function checkPokemonsBody(pokemons, minItems) {
    if (!Array.isArray(pokemons)) {
        return result(false, 400, "pokemons must be an array.")
    }

    const maxTeamSize = 6
    if (pokemons.length > maxTeamSize) {
        return result(false, 400, "pokemons cannot contain more than 6 pokemon.")
    }

    if (pokemons.length < minItems) {
        return result(false, 400, "pokemons cannot be empty.")
    }

    const ids = new Set()
    for (const [index, pokemon] of pokemons.entries()) {
        if (typeof pokemon !== "object" || pokemon === null || Array.isArray(pokemon)) {
            const notObject = result(false, 400, "Each pokemon must be an object.")
            notObject.errorIndex = index
            return notObject
        }

        if (!Number.isInteger(pokemon.pkm_id)) {
            const badPkmId = result(false, 400, "pokemon.pkm_id must be an integer.")
            badPkmId.errorIndex = index
            return badPkmId
        }

        ids.add(pokemon.pkm_id)
    }

    if (ids.size !== pokemons.length) {
        return result(false, 409, "The same pokemon appears twice in the body.")
    }

    return result(true, 200, "pokemons body is valid.")
}

export async function checkPokemonContent(pokemon) {
    const idCheck = await pkmIdCheck(pokemon.pkm_id)
    if (!idCheck.ok) {
        return idCheck
    }

    const optionnalChecks = [
        {value: pokemon.gender, validate: () => genderValidator(pokemon.pkm_id, pokemon.gender)},
        {value: pokemon.abi_id, validate: () => abilityValidator(pokemon.pkm_id, pokemon.abi_id)},
        {value: pokemon.attacks, validate: () => attacksValidator(pokemon.pkm_id, pokemon.attacks)},
        {value: pokemon.evs, validate: () => evValidator(pokemon.evs)},
        {value: pokemon.nat_id, validate: () => natureValidator(pokemon.nat_id)},
        {value: pokemon.obj_id, validate: () => objValidator(pokemon.obj_id)},
    ]

    for (const optionnalCheck of optionnalChecks) {
        if (!isProvided(optionnalCheck.value)) {
            continue
        }

        await optionnalCheck.validate()
        // const check = await optionnalCheck.validate()
        // if (!check.ok) {
        //     return check
        // }
    }

    return result(true, 200, "Pokemon is valid.")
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
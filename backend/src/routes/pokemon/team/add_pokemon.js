/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* add_pokemon.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 12:38:03 by rruiz           #+#    #+#              */
/* Updated: 2026/11/13 16:10:22 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { pkmIdCheck, teamIdCheck } from "../../../utils/id_check.js"
import { duplicateValidator, genderValidator, abilityValidator, attacksValidator, evValidator } from "../../../utils/pokemon_validator.js"
import result from "../../../utils/return_result.js"

async function test1(userId, teamId, pokemons){
    const idCheck = await teamIdCheck(userId, teamId)
    if (!idCheck.ok) {
        return idCheck
    }

    if (!Array.isArray(pokemons) || pokemons.length === 0) {
        return result(false, 400, "pokemons must be a non-empty array.")
    }

    let ids = new Set()
    for (const pokemon of pokemons) {
        if (typeof pokemon !== "object" || pokemon === null || Array.isArray(pokemon)) {
            return result(false, 400, "Each pokemon must be an object.")
        }
        if (!Number.isInteger(pokemon.pkm_id)) {
            return result(false, 400, "pokemon.pkm_id must be an integer.")
        }
        ids.add(pokemon.pkm_id)
    }
    if (ids.size !== pokemons.length) {
        return result(false, 409, "The same Pokemon appears twice in the body.")
    }

    for (const [index, pokemon] of pokemons.entries()) {
        const check = await checkPokemon(teamId, pokemon)
        if (!check.ok) {
            check.errorIndex = index
            return check
        }
    }

    return result(true, 200, "Pokemons are valid.")
}

async function checkPokemon(teamId, pokemon) {
    const idCheck =  await pkmIdCheck(pokemon.pkm_id)
    if (!idCheck.ok) {
        return idCheck
    }

    const duplicateCheck = await duplicateValidator(teamId, pokemon.pkm_id)
    if (!duplicateCheck.ok) {
        return duplicateCheck
    }

    const genderProvided = isProvided(pokemon.gender)
    if (genderProvided) {
        const genderCheck = await genderValidator(pokemon.pkm_id, pokemon.gender)
        if (!genderCheck.ok) {
            return genderCheck
        }
    }

    const abilityProvided = isProvided(pokemon.abi_id)
    if (abilityProvided) {
        const abilityCheck = await abilityValidator(pokemon.pkm_id, pokemon.abi_id)
        if (!abilityCheck.ok) {
            return abilityCheck
        }
    }

    const attacksProvided = isProvided(pokemon.attacks)
    if (attacksProvided) {
        const attackCheck = await attacksValidator(pokemon.pkm_id, pokemon.attacks)
        if (!attackCheck.ok) {
            return attackCheck
        }
    }

    const evProvided = isProvided(pokemon.evs)
    if (evProvided) {
        const evCheck = await evValidator(pokemon.evs)
        if (!evCheck.ok) {
            return evCheck
        }
    }

    return result(true, 200, "pokemon is good.")
}

// Permet de pas flag un champ manquant comme une erreur.
function isProvided(value) {
    return value !== undefined && value !== null
}

export default async function addToTeam(server) {
    server.post('/:team_id', async (request, reply) => {
        const userId = request.user.user_id

        const teamId = Number(request.params.team_id)

        const body = request.body ?? {}

        const test = await test1(userId, teamId, body.pokemons)
        const response = {isError: !test.ok, code: test.code, status: test.status}
        if (test.errorIndex !== undefined) {
            response.errorIndex = test.errorIndex
        }

        return reply.code(response.code).send(response)
    })
}

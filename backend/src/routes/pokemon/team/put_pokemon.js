/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* put_pokemon.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 11:15:12 by rruiz           #+#    #+#              */
/* Updated: 2026/11/18 12:53:58 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { teamIdCheck } from "../../../utils/id_check.js"
import { checkPokemonContent } from "../../../utils/pokemon_validator.js"
import { checkPokemonsBody, createPokemons, isConflictError } from "../../../utils/teams_helper.js"
import result from "../../../utils/return_result.js"

async function validateRequest(userId, teamId, pokemons) {
    const teamCheck = await teamIdCheck(userId, teamId)
    if (!teamCheck.ok) {
        return teamCheck
    }

    const bodyCheck = checkPokemonsBody(pokemons, 0)
    if (!bodyCheck.ok) {
        return bodyCheck
    }

    for (const [index, pokemon] of pokemons.entries()) {
        await checkPokemonContent(pokemon)
        // const contentCheck = await checkPokemonContent(pokemon)
        // if (!contentCheck.ok) {
        //     contentCheck.errorIndex = index
        //     return contentCheck
        // }
    }

    return result(true, 200, "pokemons are valid.")
}

async function replaceTeam(teamId, pokemons) {
    const slots = pokemons.map((pokemon, index) => index + 1)

    let created
    try {
        created = await prisma.$transaction(async (tx) => {
            await tx.pokemon_modification.deleteMany({
                where: {
                    team_id: teamId
                }
            })

            const newPokemons = await createPokemons(tx, teamId, pokemons, slots)
            await tx.team.update({
                where: {
                    team_id: teamId
                },
                data: {
                    team_is_valid: false
                }
            })

            return newPokemons
        })
    } catch (e) {
        if (isConflictError(e)) {
            console.error(e)
            return result(false, 409, "Conflict while saving the team.")
        }

        return result(false, 500, "Unexpected error while saving the team.")
    }

    const saved = result(true, 200, "Team saved.")
    saved.pokemons = created
    return saved
}

export default async function putPokemons(server) {
    server.put('/:id', async (request, reply) => {
        const userId = request.user.user_id

        const teamId = Number(request.params.id)

        const body = request.body ?? {}

        const requestCheck = await validateRequest(userId, teamId, body.pokemons)
        if (!requestCheck.ok) {
            const errorResponse = {isError: true, code: requestCheck.code, status: requestCheck.status}
            if (requestCheck.errorIndex !== undefined) {
                errorResponse.errorIndex = requestCheck.errorIndex
            }
            return reply.code(errorResponse.code).send(errorResponse)
        }

        const saved = await replaceTeam(teamId, body.pokemons)
        if (!saved.ok) {
            return reply.code(saved.code).send({isError: true, code: saved.code, status: saved.status})
        }
        const response = {isError: false, code: saved.code, status: saved.status}
        response.team_id = teamId
        response.team_is_valid = false
        return reply.code(response.code).send(response)
    })
}
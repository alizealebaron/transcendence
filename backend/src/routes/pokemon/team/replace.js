/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* replace.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/16 17:53:42 by rruiz           #+#    #+#              */
/* Updated: 2026/12/17 09:33:03 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import result from "../../../utils/return_result.js"
import { isFilledString, teamNameValidation } from "../../../utils/validators.js"
import { validateRequest, replaceTeam } from "./put_pokemon.js"

function validateName(teamName) {
    if (!isFilledString(teamName)) {
        return result(false, 400, "Invalid field, team name is required.")
    }
    return teamNameValidation(teamName)
}

export default async function replaceTeamRoute(server) {
    server.put('/:id', async (request, reply) => {
        const userId = request.user.user_id
        const teamId = Number(request.params.id)
        const body = request.body ?? {}

        const nameCheck = validateName(body.team_name)
        if (!nameCheck.ok) {
            return reply.code(nameCheck.code).send({
                isError: true,
                code: nameCheck.code,
                status: nameCheck.status
            })
        }

        const requestCheck = await validateRequest(userId, teamId, body.pokemons)
        if (!requestCheck.ok) {
            const errorResponse = {
                isError: true,
                code: requestCheck.code,
                status: requestCheck.status
            }
            if (requestCheck.errors !== undefined) {
                errorResponse.errors = requestCheck.errors
            }
            return reply.code(errorResponse.code).send(errorResponse)
        }

        const saved = await replaceTeam(teamId, body.pokemons, prisma, body.team_name)
        if (!saved.ok) {
            return reply.code(saved.code).send({
                isError: true,
                code: saved.code,
                status: saved.status
            })
        }

        return reply.code(saved.code).send({
            isError: false,
            code: saved.code,
            status: saved.status,
            team_id: teamId,
            team_name: body.team_name,
            team_is_valid: false
        })
    })
}

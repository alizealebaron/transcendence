/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:18:51 by rruiz           #+#    #+#              */
/* Updated: 2026/11/10 09:33:35 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { teamIdCheck } from "../../../utils/id_check.js"
import result from "../../../utils/return_result.js"

async function getATeam(userId, teamId) {
    const idCheck = await teamIdCheck(userId, teamId)
    if (!idCheck.ok) {
        return idCheck
    }

    let team
    try {
        team = await prisma.team.findFirst({
            where: {
                user_id: userId,
                team_id: teamId
            },
            select: {
                team_id: true,
                team_name: true,
                team_is_valid: true,
                modifications: {
                    select: {
                        pkm_mod_id: true,
                        pkm_gender: true,
                        pkm_ev_pv: true,
                        pkm_ev_atk: true,
                        pkm_ev_def: true,
                        pkm_ev_spatk: true,
                        pkm_ev_spdef: true,
                        pkm_ev_spd: true,
                        nature: true,
                        object: true,
                        ability: true,
                        pkm: true,
                        attacks: true
                    }
                }
            }
        })

    } catch (e) {
        console.error(e.message)
        return result(false, 500, "Error during team recovery.")
    }

    if (team === null) {
        return result(false, 404, "Team not found.")
    }

    const response = result(true, 200, "Team found.")
    response.team = {
        team_id: team.team_id,
        team_name: team.team_name,
        team_is_valid: team.team_is_valid,
        pokemons: team.modifications
    }

    return response
}

export default async function getTeam(server) {
    server.get('/:id', async (request, reply) => {
        const userId = request.user.user_id

        const teamId = Number(request.params.id)

        const team = await getATeam(userId, teamId)

        const response = {isError: !team.ok, code: team.code, status: team.status}
        if (team.ok) {
            response.team = team.team
        }

        return reply.code(response.code).send(response)
    })
}

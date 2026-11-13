/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* list.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 12:35:41 by rruiz           #+#    #+#              */
/* Updated: 2026/11/06 13:59:16 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import result from "../../../utils/return_result.js"

async function getTeams(userId) {
    let teams
    try {
        teams = await prisma.team.findMany({
            where: {
                user_id: userId
            },
            select: {
                team_id: true,
                team_name: true,
                team_is_valid: true,
                modifications: {
                    select: {
                        pkm: {
                            select: {
                                pkm_id: true,
                                pkm_name: true
                            }
                        }
                    }
                }
            }
        })
    } catch (e) {
        return result(false, 500, "Error during retrieving teams.")
    }

    const formatted = teams.map((team) => ({
        team_id: team.team_id,
        team_name: team.team_name,
        team_is_valid: team.team_is_valid,
        pokemons: team.modifications.map((mod) => mod.pkm),
        pokemons_count: team.modifications.length
    }))

    const response = result(true, 200, "Teams found.")
    response.teams = formatted
    return response
}

export default async function getAllTeams(server) {
    server.get('/', async (request, reply) => {
        const userId = request.user.user_id

        const teams = await getTeams(userId)
        let response = {isError: !teams.ok, code: teams.code, status: teams.status}
        if (teams.ok) {
            response.teamList = teams.teams
        }
        return reply.code(response.code).send(response)
    })
}
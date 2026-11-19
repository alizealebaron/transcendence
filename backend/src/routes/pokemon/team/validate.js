/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* validate.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/17 04:36:08 by rruiz           #+#    #+#              */
/* Updated: 2026/11/19 12:57:11 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { teamIdCheck } from "../../../utils/id_check.js"
import { checkTeamComplete } from "../../../utils/validate.js"

async function loadTeam(userId, teamId) {
    const team = await prisma.team.findFirst({
        where: {
            user_id: userId,
            team_id: teamId
        },
        select: { 
            modifications: {
                select: {
                    pkm_slot: true,
                    pkm_gender: true,
                    abi_id: true,
                    pkm: {
                        select: {
                            pkm_gender: true
                        }
                    },
                    attacks: {
                        select: {
                            atk_id: true
                        }
                    }
                },
                orderBy: {
                    pkm_slot: "asc"
                }
            }
        }
    })

    return team
}

export default async function validateTeam(server) {
    server.post('/:id', async (request, reply) => {
        const userId = request.user.user_id
        const teamId = Number(request.params.id)

        const teamCheck = await teamIdCheck(userId, teamId)
        if (!teamCheck.ok) {
            return reply.code(teamCheck.code).send({isError: true, code: teamCheck.code, status: teamCheck.status})
        }

        let team
        try {
            team = await loadTeam(userId, teamId)
        } catch (e) {
            return reply.code(500).send({isError: true, code: 500, status: "Error during team recovery."})
        }

        const check = checkTeamComplete(team.modifications)

        try {
            await prisma.team.update({
                where: {
                    user_id: userId,
                    team_id: teamId
                },
                data: {
                    team_is_valid: check.isComplete
                }
            })
        } catch (e) {
            return reply.code(500).send({isError: true, code: 500, status: "Error during team validation."})
        }

        const response = {isError: false, code: 200, status: "Team checked."}
        response.team_id = teamId
        response.team_is_valid = check.isComplete
        response.team_errors = check.teamProblems
        response.errors = check.errors
        return reply.code(200).send(response)
    })
}
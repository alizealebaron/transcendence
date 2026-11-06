/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* delete.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 10:11:04 by rruiz           #+#    #+#              */
/* Updated: 2026/11/06 10:16:06 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { teamIdCheck } from "../../../utils/id_check.js"

export default async function deleteTeam(server) {
    server.delete('/', async (request, reply) => {
        const userId = request.user.user_id

        const body = request.body ?? {}
        const teamId = Number(body.team_id)

        const teamCheck = await teamIdCheck(userId, teamId)
        if (!teamCheck.ok) {
            return reply.code(teamCheck.code).send({isError: !teamCheck.ok, code: teamCheck.code, status: teamCheck.status})
        }

        try {
            await prisma.team.delete({
                where : {
                    user_id: userId,
                    team_id: teamId
                }
            })
        } catch (e) {
            return reply.code(500).send({isError: true, code: 500, status: "Team deletion failed."})
        }

        return reply.code(200).send({isError: false, code: 200, status: "Team deleted."})
    })
}
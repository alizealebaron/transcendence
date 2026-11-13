/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* create.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/03 14:08:09 by rruiz           #+#    #+#              */
/* Updated: 2026/11/04 11:11:52 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { teamNameValidation, isFilledString } from "../../../utils/validators.js"

export default async function (server) {
    server.post("/", async (request, reply) => {
        const userId = request.user.user_id

        const body = request.body ?? {}
        const teamName = body.team_name

        if (!isFilledString(teamName)){
            return reply.code(400).send({isError: true, code: 400, status: "Invalid field: team_name is required."})
        }

        const teamNameCheck = teamNameValidation(teamName)

        if (!teamNameCheck.ok) {
            return reply.code(teamNameCheck.code).send({isError: !teamNameCheck.ok, code: teamNameCheck.code, status: teamNameCheck.status})
        }

        let team
        try {
            team = await prisma.team.create({
                data: {
                    team_name: teamName,
                    user_id: userId
                }
            })
        } catch (e) {
            if (e?.code === "P2002") {
                return reply.code(409).send({isError: true, code: 409, status: "Team name is already used."})
            }
            return reply.code(500).send({isError: true, code: 500, status: "Unexpected error during team creating."})
        }

        let response = {isError: false, code: 201, status: "Team created."}
        response.team_id = team.team_id
        response.team_name = team.team_name
        return reply.code(response.code).send(response)
    })
}

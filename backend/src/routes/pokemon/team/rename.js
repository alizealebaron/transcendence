/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* rename.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/08 23:11:31 by rruiz           #+#    #+#              */
/* Updated: 2026/11/08 23:13:54 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { teamIdCheck } from "../../../utils/id_check.js"
import result from "../../../utils/return_result.js"
import { teamNameValidation, isFilledString } from "../../../utils/validators.js"

async function rename(userId, teamId, name) {
	const idCheck = await teamIdCheck(userId, teamId)
	if (!idCheck.ok) {
		return idCheck
	}

	if (!isFilledString(name)) {
		return result(false, 400, "Invalid field, team name is required.")
	}

	const teamNameCheck = teamNameValidation(name)
    if (!teamNameCheck.ok) {
        return teamNameCheck
    }

	try {
		await prisma.team.update({
			where: {
				user_id: userId,
				team_id: teamId
			},
			data: {
				team_name: name
			}
		})
	} catch (e) {
				if (e?.code === "P2002") {
			return result(false, 409, "Team name is already used.")
		}
		return result(false, 500, "Error during team renaming.")
	}

	return result(true, 200, "Team renamed.")
}

export default async function renameTeam(server) {
	server.patch('/:id', async (request, reply) => {
		const userId = request.user.user_id

		const teamId = Number(request.params.id)

		const body = request.body ?? {}
		const newTeamName = body.team_name

		const renamed = await rename(userId, teamId, newTeamName)
		const response = {isError: !renamed.ok, code: renamed.code, status: renamed.status}

		return reply.code(response.code).send(response)
	})
}
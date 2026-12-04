/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* team_check.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 13:42:13 by rruiz           #+#    #+#              */
/* Updated: 2026/11/28 13:55:05 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import result from "../../return_result.js"

export async function teamCheckForChallenge(userId, teamId) {
    if (!Number.isInteger(teamId)) {
        return result(false, 400, "Id must be an integer.")
    }

    let teamIsValid
    try {
        teamIsValid = await prisma.team.findFirst({
            where: {
                user_id: userId,
                team_id: teamId
            },
            select: {
                team_is_valid: true
            }
        })
    } catch (e) {
        return result(false, 500, "Error during team retrieving.")
    }

    if (teamIsValid === null) {
        return result(false, 404, "Team not found.")
    }

    if (!teamIsValid.team_is_valid) {
        return result(false, 409, "Team is not valid.")
    }

    return result(true, 200, "Team is valid.")
}

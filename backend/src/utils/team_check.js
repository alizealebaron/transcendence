/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* team_check.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/04 10:33:26 by rruiz           #+#    #+#              */
/* Updated: 2026/11/04 11:04:36 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import result from "./return_result.js"

export default async function teamCheck(userId, teamId) {
    if (!Number.isInteger(userId) || !Number.isInteger(teamId)) {
        return result(false, 400, "Id must be a integer.")
    }

    let team
    try {
        team = await prisma.team.findFirst({
            where: {
                user_id: userId,
                team_id: teamId
            }
        })
    } catch (e) {
        return result(false, 500, "Error during team searching.")
    }

    if (team === null) {
        return result(false, 404, "Team not found.")
    }

    let response = result(true, 200, "Team found.")
    response.team = team
    return response
}
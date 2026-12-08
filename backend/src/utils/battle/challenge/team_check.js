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
import { checkTeamComplete } from "../../validate.js"

export async function teamCheckForChallenge(userId, teamId) {
    if (!Number.isInteger(teamId)) {
        return result(false, 400, "Id must be an integer.")
    }

    let team
    try {
        team = await prisma.team.findFirst({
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
    } catch (e) {
        return result(false, 500, "Error during team retrieving.")
    }

    if (team === null) {
        return result(false, 404, "Team not found.")
    }

    const check = checkTeamComplete(team.modifications)
    if (!check.isComplete) {
        return result(false, 409, "Team is not valid.")
    }

    return result(true, 200, "Team is valid.")
}

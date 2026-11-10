/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* id_check.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/16 10:10:44 by rruiz           #+#    #+#              */
/* Updated: 2026/11/10 09:57:54 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import result from "./return_result.js"
import {isValidId} from "./validators.js"

export async function idCheck(id) {
    // Verification de si friendId est bien un int.
    if (!Number.isInteger(id)) {
        return result(false, 400, "Id must be a integer.")
    }

    // Si l'ami n'existe pas.
    let exist
    try {
        exist = await isValidId(id)
    } catch (e) {
        return result(false, 500, e.message || "User lookup failed.")
    }

    if (!exist) {
        return result(false, 404, "User not found.")
    }

    return result(true, 200, "User found.")
}

export async function teamIdCheck(userId, teamId) {
    if (!Number.isInteger(teamId)) {
        return result(false, 400, "Id must be an integer.")
    }

    let exist
    try {
        exist = await prisma.team.findFirst({
            where: {
                user_id: userId,
                team_id: teamId
            }
        })
    } catch (e) {
        return result(false, 500, e.message || "Team lookup failed.")
    }

    if (exist === null) {
        return result(false, 404, "Team not found.")
    }

    return result(true, 200, "Team found.")
}

export async function pkmIdCheck(pkmId) {
    if (!Number.isInteger(pkmId)) {
        return result(false, 400, "Id must be an integer.")
    }

    let exist
    try {
        exist = await prisma.pokemon.findFirst({
            where: {
                pkm_id: pkmId
            }
        })
    } catch (e) {
        return result(false, 500, e.message || "Pokemon lookup failed.")
    }

    if (exist === null) {
        return result(false, 404, "Pokemon not found.")
    }

    return result(true, 200, "Pokemon found.")
}

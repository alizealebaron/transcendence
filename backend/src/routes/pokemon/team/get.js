/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:18:51 by rruiz           #+#    #+#              */
/* Updated: 2026/11/18 12:55:16 by rruiz           ###   ########.fr       */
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
                        nature: {
                            select: {
                                nat_id: true,
                                nat_name: true
                            }
                        },
                        object: {
                            select: {
                                obj_id: true,
                                obj_name: true
                            }
                        },
                        ability: {
                            select: {
                                abi_id: true,
                                abi_name: true,
                            }
                        },
                        pkm: {
                            select: {
                                pkm_id: true,
                                pkm_name: true,
                                types: {
                                    select: {
                                        type_id: true
                                    }
                                }
                            }
                        },
                        attacks: {
                            select: {
                                atk_id: true,
                                atk_slot: true
                            }
                        },
                        pkm_slot: true
                    }
                }
            }
        })

    } catch (e) {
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

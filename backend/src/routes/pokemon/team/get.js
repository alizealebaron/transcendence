/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:18:51 by rruiz           #+#    #+#              */
/* Updated: 2026/11/18 13:32:24 by rruiz           ###   ########.fr       */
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
                                        type: {
                                            select: {
                                                type_name: true
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        attacks: {
                            select: {
                                atk_id: true,
                                atk_slot: true,
                                atk: {
                                    select: {
                                        atk_name: true
                                    }
                                }
                            },
                            orderBy: {
                                atk_slot: "asc"
                            }
                        },
                        pkm_slot: true
                    },
                    orderBy: {
                        pkm_slot: "asc"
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
    response.team = formatTeam(team)

    return response
}

function formatTeam(team) {
    return {
        team_id: team.team_id,
        team_name: team.team_name,
        team_is_valid: team.team_is_valid,
        pokemons: team.modifications.map((mod) => ({
            pkm_mod_id: mod.pkm_mod_id,
            pkm_slot: mod.pkm_slot,
            pkm_id: mod.pkm.pkm_id,
            pkm_name: mod.pkm.pkm_name,
            pkm_gender: mod.pkm_gender,
            types: mod.pkm.types.map((link) => link.type.type_name),
            nat_id: mod.nature?.nat_id ?? null,
            nat_name: mod.nature?.nat_name ?? null,
            obj_id: mod.object?.obj_id ?? null,
            obj_name: mod.object?.obj_name ?? null,
            abi_id: mod.ability?.abi_id ?? null,
            abi_name: mod.ability?.abi_name ?? null,
            evs: {
                pv: mod.pkm_ev_pv,
                atk: mod.pkm_ev_atk,
                def: mod.pkm_ev_def,
                spatk: mod.pkm_ev_spatk,
                spdef: mod.pkm_ev_spdef,
                spd: mod.pkm_ev_spd
            },
            attacks: mod.attacks.map((atk) => ({
                atk_id: atk.atk_id,
                atk_slot: atk.atk_slot,
                atk_name: atk.atk.atk_name
            }))
        }))
    }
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

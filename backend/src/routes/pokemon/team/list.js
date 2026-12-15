/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* list.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 12:35:41 by rruiz           #+#    #+#              */
/* Updated: 2026/11/10 13:15:33 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import result from "../../../utils/return_result.js"

async function getTeams(userId) {
    let teams
    try {
        teams = await prisma.team.findMany({
            where: {
                user_id: userId
            },
            select: {
                team_id: true,
                team_name: true,
                team_is_valid: true,
                modifications: {
                    select: {
                        pkm_slot: true,
                        pkm_gender: true,
                        pkm_ev_pv: true,
                        pkm_ev_atk: true,
                        pkm_ev_def: true,
                        pkm_ev_spatk: true,
                        pkm_ev_spdef: true,
                        pkm_ev_spd: true,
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
                        object: {
                            select: {
                                obj_id: true,
                                obj_name: true
                            }
                        },
                        ability: {
                            select: {
                                abi_id: true,
                                abi_name: true
                            }
                        },
                        nature: {
                            select: {
                                nat_id: true,
                                nat_name: true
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
                        }
                    },
                    orderBy: {
                        pkm_slot: "asc"
                    }
                }
            }
        })
    } catch (e) {
        return result(false, 500, "Error during retrieving teams.")
    }

    const formatted = teams.map((team) => ({
        team_id: team.team_id,
        team_name: team.team_name,
        team_is_valid: team.team_is_valid,
        pokemons: team.modifications.map((mod) => ({
            pkm_id: mod.pkm.pkm_id,
            pkm_name: mod.pkm.pkm_name,
            pkm_slot: mod.pkm_slot,
            pkm_gender: mod.pkm_gender,
            types: (mod.pkm.types ?? []).map((link) => link.type?.type_name).filter(Boolean),
            obj_id: mod.object?.obj_id ?? null,
            obj_name: mod.object?.obj_name ?? null,
            abi_id: mod.ability?.abi_id ?? null,
            abi_name: mod.ability?.abi_name ?? null,
            nat_id: mod.nature?.nat_id ?? null,
            nat_name: mod.nature?.nat_name ?? null,
            evs: {
                pv: mod.pkm_ev_pv,
                atk: mod.pkm_ev_atk,
                def: mod.pkm_ev_def,
                spatk: mod.pkm_ev_spatk,
                spdef: mod.pkm_ev_spdef,
                spd: mod.pkm_ev_spd
            },
            attacks: (mod.attacks ?? []).map((atk) => ({
                atk_id: atk.atk_id,
                atk_slot: atk.atk_slot,
                atk_name: atk.atk?.atk_name ?? null
            }))
        })),
        pokemons_count: team.modifications.length
    }))

    const response = result(true, 200, "Teams found.")
    response.teams = formatted
    return response
}

export default async function getAllTeams(server) {
    server.get('/', async (request, reply) => {
        const userId = request.user.user_id

        const teams = await getTeams(userId)
        let response = {isError: !teams.ok, code: teams.code, status: teams.status}
        if (teams.ok) {
            response.teamList = teams.teams
        }
        return reply.code(response.code).send(response)
    })
}

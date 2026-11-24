/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* loader.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/21 13:39:48 by rruiz           #+#    #+#              */
/* Updated: 2026/11/21 17:34:15 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import { idCheck, teamIdCheck } from "../id_check.js"
import result from "../return_result.js"
import { checkTeamValidity } from "../teams_helper.js"
import { buildBattlePokemon } from "./builder.js"

export async function loadTeam(userId, teamId) {
    const userIdCheck = await idCheck(userId)
    if (!userIdCheck.ok) {
        return userIdCheck
    }

    const teamCheck = await teamIdCheck(userId, teamId)
    if (!teamCheck.ok) {
        return teamCheck
    }

    const teamIsValid = await checkTeamValidity(userId, teamId)
    if (!teamIsValid.ok) {
        return teamIsValid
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
                team_is_valid: true,
                modifications: {
                    select: {
                        pkm_mod_id: true,
                        pkm_slot: true,
                        pkm_gender: true,
                        pkm_ev_pv: true,
                        pkm_ev_atk: true,
                        pkm_ev_def: true,
                        pkm_ev_spatk: true,
                        pkm_ev_spdef: true,
                        pkm_ev_spd: true,
                        nature: {
                            select: {
                                nat_up: true,
                                nat_down: true
                            }
                        },
                        ability: {
                            select: {
                                abi_name: true
                            }
                        },
                        object: {
                            select: {
                                obj_name: true
                            }
                        },
                        pkm: {
                            select: {
                                pkm_id: true,
                                pkm_name: true,
                                pkm_gender: true,
                                pkm_pv: true,
                                pkm_atk: true,
                                pkm_def: true,
                                pkm_spatk: true,
                                pkm_spdef: true,
                                pkm_spd: true,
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
                                atk_slot: true,
                                atk: {
                                    select: {
                                        atk_id: true,
                                        atk_name: true,
                                        atk_power: true,
                                        atk_category: true,
                                        atk_precision: true,
                                        atk_priority: true,
                                        atk_pp: true,
                                        type: {
                                            select: {
                                                type_name: true
                                            }
                                        }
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
        return result(false, 500, "Error during team retrieving.")
    }

    if (team === null) {
        return result(false, 404, "Team not found.")
    }

    if (!team.team_is_valid) {
        return result(false, 409, "Team is not valid.")
    }

    const response = result(true, 200, "Team loaded.")
    response.battleTeam = team.modifications.map(buildBattlePokemon)
    return response
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* loader.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/21 13:39:48 by rruiz           #+#    #+#              */
/* Updated: 2026/12/12 13:22:10 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import { idCheck, teamIdCheck } from "../id_check.js"
import result from "../return_result.js"
import { buildBattlePokemon } from "./builder.js"
import { checkTeamComplete } from "../validate.js"
import { dmmfToRuntimeDataModel } from "../../../ORM/generated/prisma/runtime/client.js"

export async function loadTeam(userId, teamId) {
    const userIdCheck = await idCheck(userId)
    if (!userIdCheck.ok) {
        return userIdCheck
    }

    const teamCheck = await teamIdCheck(userId, teamId)
    if (!teamCheck.ok) {
        return teamCheck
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
                        abi_id: true,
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
                                abi_id: true,
                                abi_name: true,
                            }
                        },
                        object: {
                            select: {
                                obj_id: true,
                                obj_name: true,
                                obj_category: true,
                                obj_attributes: true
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
                                        atk_description: true,
                                        atk_drain: true,
                                        atk_healing: true,
                                        atk_ailment: true,
                                        atk_ailment_chance: true,
                                        atk_effect_prob: true,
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

    const check = checkTeamComplete(team.modifications.map((pokemon) => ({
        pkm_slot: pokemon.pkm_slot,
        pkm_gender: pokemon.pkm_gender,
        abi_id: pokemon.abi_id,
        pkm: pokemon.pkm,
        attacks: pokemon.attacks
    })))
    if (!check.isComplete) {
        return result(false, 409, "Team is not valid.")
    }

    const response = result(true, 200, "Team loaded.")
    response.battleTeam = team.modifications.map(buildBattlePokemon)
    return response
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get_info.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/03 12:56:58 by rruiz           #+#    #+#              */
/* Updated: 2026/11/12 14:42:02 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import { pkmIdCheck } from "../../utils/id_check.js"
import result from "../../utils/return_result.js"

async function pokemonInfo(pkmId) {
    const idCheck = await pkmIdCheck(pkmId)
    if (!idCheck.ok) {
        return idCheck
    }

    let pokemon
    try {
        pokemon = await prisma.pokemon.findFirst({
            where: {
                pkm_id: pkmId
            },
            select: {
                pkm_id: true,
                pkm_num: true,
                pkm_name: true,
                pkm_height: true,
                pkm_weight: true,
                pkm_pv: true,
                pkm_atk: true,
                pkm_def: true,
                pkm_spatk: true,
                pkm_spdef: true,
                pkm_spd: true,
                types: {
                    select: {
                        type_id: true,
                        type: {
                            select: {
                                type_name: true,
                                type_id: true
                            }
                        }
                    }
                },
                abilities: {
                    select: {
                        abi_id: true,
                        is_hidden: true,
                        abi: {
                            select: {
                                abi_name: true,
                                abi_description: true
                            }
                        },
                    }
                },
                attacks: {
                    select: {
                        atk_id: true,
                        atk: {
                            select: {
                                atk_id: true,
                                atk_name: true,
                                atk_category: true,
                                atk_pp: true,
                                atk_precision: true,
                                atk_description: true,
                                type: {
                                    where: {
                                        type_id: type_id
                                    },
                                    select: {
                                        type_name: true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })

    } catch (e) {
        // return result(false, 500, "Error during team recovery.")dwadwlkadw;lljwdawad
        return result(false, 500, e.message)
    }

    const response = result(true, 200, "Pokemon info found.")
    response.pokemon = pokemon
    return response
}

export default async function getPokemonInfo(server) {
    server.get('/:pkm_id', async (request, reply) => {
        const pkmId = Number(request.params.pkm_id)

        const pkmInfo = await pokemonInfo(pkmId)

        const response = {isError: !pkmInfo.ok, code: pkmInfo.code, status: pkmInfo.status}
        if (pkmInfo.ok) {
            response.pokemon = pkmInfo.pokemon
        }

        return reply.code(response.code).send(response)
    })
}

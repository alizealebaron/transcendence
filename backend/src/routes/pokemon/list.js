/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* list.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/02 16:22:23 by rruiz           #+#    #+#              */
/* Updated: 2026/11/02 18:04:18 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"

async function pokemonList(start) {
    let pkmList
    try {
        pkmList = await prisma.pokemon.findMany({
            where: {
                pkm_name: {
                    startsWith: start
                }
            },
            select: {
                pkm_num: true,
                pkm_name: true,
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
                                type_id: true,
                                type_name: true
                            }
                        }
                    }
                },
                abilities: {
                    select: {
                        abi: {
                            select: {
                                abi_id: true,
                                abi_name: true
                            }
                        },
                    is_hidden: true
                    }
                }
            }
        })
    } catch (e) {
        // return result(false, 500, "Failed to retrieve the list of Pokémon.")
        return result(false, 500, e)
    }

    const response = result(true, 200, "Pokemon list found.")
    response.pkmList = pkmList
    return response
}

export async function getPokemonList(server) {
    server.get('/:start', async (request, reply) => {
        const start = request.params.start

        const pkmList = await pokemonList(start)

        const response = {isError: !pkmList.ok, code: pkmList.code, status: pkmList.status}
        if (pkmList.ok) {
            response.pkmList = pkmList.pkmList
        }

        return reply.code(response.code).send(response)
    })
}
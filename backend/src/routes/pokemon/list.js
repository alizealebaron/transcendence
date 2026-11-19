/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* list.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/02 16:22:23 by rruiz           #+#    #+#              */
/* Updated: 2026/11/19 13:09:06 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"

async function pokemonList() {
    let pkmList
    try {
        pkmList = await prisma.pokemon.findMany({
            select: {
                pkm_id: true,
                pkm_num: true,
                pkm_name: true,
                pkm_pv: true,
                pkm_atk: true,
                pkm_def: true,
                pkm_spatk: true,
                pkm_spdef: true,
                pkm_spd: true,
                pkm_gender: true,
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
            },
            orderBy: {
                pkm_name: "asc"
            }
        })
    } catch (e) {
        return result(false, 500, "Failed to retrieve the list of Pokémon.")
    }

    for (const pkm of pkmList) {
        pkm.pkm_bst = pkm.pkm_pv + pkm.pkm_atk + pkm.pkm_def + pkm.pkm_spatk + pkm.pkm_spdef + pkm.pkm_spd
    }

    const response = result(true, 200, "Pokemon list found.")
    response.pkmList = pkmList
    return response
}

export async function getPokemonList(server) {
    server.get('/', async (request, reply) => {
        const pkmList = await pokemonList()

        const response = {isError: !pkmList.ok, code: pkmList.code, status: pkmList.status}
        if (pkmList.ok) {
            response.pkmList = pkmList.pkmList
        }

        return reply.code(response.code).send(response)
    })
}
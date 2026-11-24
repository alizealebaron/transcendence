/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* nat_list.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 11:00:20 by rruiz           #+#    #+#              */
/* Updated: 2026/11/24 11:08:33 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import result from "../utils/return_result.js"

async function natureList() {
    let natList
    try {
        natList = await prisma.pokemon_nature.findMany({
            select: {
                nat_id: true,
                nat_name: true,
                nat_up: true,
                nat_down: true
            },
            orderBy: {
                nat_name: "asc"
            }
        })
    } catch (e) {
        return result(false, 500, "Failed to retrieve the list of nature.")
    }

    const response = result(true, 200, "Nature list found.")
    response.natList = natList
    return response
}

export default async function getNatureList(server) {
    server.get('/', async (request, reply) => {
        const natList = await natureList()

        const response = {isError: !natList.ok, code: natList.code, status: natList.status}
        if (natList.ok) {
            response.natList = natList.natList
        }

        return reply.code(response.code).send(response)
    })
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* obj_list.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 14:09:14 by rruiz           #+#    #+#              */
/* Updated: 2026/11/19 14:24:07 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import result from "../utils/return_result.js"

async function ObjectList() {
    let objList
    try {
        objList = await prisma.pokemon_object.findMany({
            select: {
                obj_id: true,
                obj_name: true,
                obj_description: true,
                obj_fling_power: true,
                obj_fling_effect: true,
                obj_attributes: true,
                obj_category: true
            },
            orderBy: {
                obj_name: "asc"
            }
        })
    } catch (e) {
        return result(false, 500, "Failed to retrieve the list of object.")
    }

    const response = result(true, 200, "Object list found.")
    response.objList = objList
    return response
}

export default async function getObjectList(server) {
    server.get('/', async (request, reply) => {
        const objList = await ObjectList()

        const response = {isError: !objList.ok, code: objList.code, status: objList.status}
        if (objList.ok) {
            response.objList = objList.objList
        }

        return reply.code(response.code).send(response)
    })
}
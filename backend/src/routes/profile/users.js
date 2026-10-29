/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* users.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 11:07:32 by rruiz           #+#    #+#              */
/* Updated: 2026/10/13 11:21:29 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"

async function getUsers() {
    const users = await prisma.user_showdown.findMany({
        select: {
			user_id: true,
            user_avatar: true,
            user_name: true,
            user_win: true,
            user_loose: true,
            user_elo: true,
            user_avatar: true
        }
    })

    const response = result(true, 200, "Voilà les data des users.")
    response.users = users
    return response
}

export default async function getAllUsers(server) {
    server.get('/', async (request, reply) => {
        const users = await getUsers()

        const response = {isError: !users.ok, code: users.code, status: users.status}
        response.users = users.users

        // Envoie la réponse HTTP au client.
        return reply.code(response.code).send(response)
    })
}

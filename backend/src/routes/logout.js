/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* logout.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/07 06:51:03 by rruiz           #+#    #+#              */
/* Updated: 2026/10/07 07:27:19 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"

export default async function logout(server) {
    server.post('/', async (request, reply) => {
        const userId = request.user.user_id
        
        try {
            await prisma.user_showdown.update({
                where: {user_id: userId},
                data: {user_token: null},
            })
        } catch (e) {
            const response = {isError: true, code: 500, status: e.message || "Token deletion failed."}
            return reply.code(response.code).send(response)
        }
        
        const response = {isError: false, code: 200, status: "See you soon."}
        return reply.code(response.code).send(response)
    })
}

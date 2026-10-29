/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* list.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/15 11:20:05 by rruiz           #+#    #+#              */
/* Updated: 2026/10/29 16:35:10 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { FriendStatut } from "../../../../ORM/generated/prisma/index.js"
import prisma from "../../../lib/prisma.js"
import result from "../../../utils/return_result.js"

async function getRequests(userId) {
    let requestsList
    try {
        requestsList = await prismaRequests(userId)
    } catch (e) {
        return result(false, 500, e.message || "User lookup failed.")
    }

    if (requestsList === null) {
        return result(false, 400, "User not found.")
    }

    const response = result(true, 200, "Friend requests found.")
    response.requests = requestsList
    return response
}

// Recupere toutes les demandes d'ami ou le userId est le premier id de la relation.
async function prismaRequests(userId) {
    const pendingRequestList = await prisma.link_user_friends.findMany({
        where: {
            user_id: userId,
            statut: {
                in: [FriendStatut.PENDING, FriendStatut.INVITE_RECEIVED]
            }
        },
        select: {
            user_1: {
                select: {
					user_id: true,
                    user_name: true,
                    user_avatar: true
                }
            },
            statut: true
        }
    })

    if (pendingRequestList === null) {
        return null
    }

    return pendingRequestList
}

export default async function getFriendRequests(server) {
    server.get('/', async (request, reply) => {
        const userId = request.user.user_id

        const friendRequests = await getRequests(userId)

        const response = {isError: !friendRequests.ok, code: friendRequests.code, status: friendRequests.status}
        if (friendRequests.ok) {
            response.requestList = friendRequests.requests
        }
        return reply.code(response.code).send(response)
    })
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* list.js                                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/16 13:44:52 by rruiz           #+#    #+#              */
/* Updated: 2026/10/29 16:42:42 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { FriendStatut } from "../../../ORM/generated/prisma/index.js"
import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"
import { isOnline } from "../../utils/connections.js"

async function getFriendList(userId) {
    let friendsList
    try {
        friendsList = await prismaRequests(userId)
    } catch (e) {
        return result(false, 500, e.message || "User lookup failed.")
    }

    if (friendsList === null) {
        return result(false, 400, "User not found.")
    }

    let friends = []
    for (const friend of friendsList) {
        friend.user_1.is_online = isOnline(friend.user_1.user_id)
        friends.push(friend)
    }

    const response = result(true, 200, "Friend list found.")
    response.friends = friends
    return response
}

// Recupere toutes les demandes d'ami ou le userId est le premier id de la relation.
async function prismaRequests(userId) {
    const friendList = await prisma.link_user_friends.findMany({
        where: {
            user_id: userId,
            statut: FriendStatut.FRIEND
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

    if (friendList === null) {
        return null
    }

    return friendList
}

export default async function getUserFriends(server) {
    server.get('/', async (request, reply) => {
        const userId = request.user.user_id

        const userFriendList = await getFriendList(userId)

        const response = {isError: !userFriendList.ok, code: userFriendList.code, status: userFriendList.status}
        if (userFriendList.ok) {
            response.friendList = userFriendList.friends
        }
        return reply.code(response.code).send(response)
    })
}
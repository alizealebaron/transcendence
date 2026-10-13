/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* send_request.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:30:12 by rruiz           #+#    #+#              */
/* Updated: 2026/10/12 15:27:33 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"
import {FriendStatut} from "../../../ORM/generated/prisma/index.js"

async function sendFriendRequest(requesterId, wantedName) {
    const wantedId = await getUserId(wantedName)

    if (wantedId == null) {
        return result(false, 404, "")
    }

    if (requesterId === wantedId) {
        return result(false, 400, "")
    }

    const {own, other} = await getFriendRelation(requesterId, wantedId)

    if (own === FriendStatut.BLOCKED || other === FriendStatut.BLOCKED) {
        return result(false, 403, "")
    }
    
    if (own === FriendStatut.FRIEND || other === FriendStatut.FRIEND) {
        return result(false, 409, "")
    }
    
    if (own === FriendStatut.PENDING) {
        return result(false, 409, "")
    }
    
    if (own === FriendStatut.INVITE_RECEIVED || other === FriendStatut.PENDING) {
        return result(false, 403, "")
    }
}

async function getUserId(userName) {
    const userId = await prisma.user_showdown.findFirst({
        where: {
            user_name: userName, 
        },
        select: {
            user_id: true,
        }
    })

    if (userId === null) {
        return null
    }

    return userId.user_id
}

async function getFriendRelation(requesterId, wantedId) {
    try {
        const ownRow = await prisma.link_user_friends.findUnique({
            where: {
                user_id_user_id_1: {
                    user_id: requesterId,
                    user_id_1: wantedId
                }
            }
        })
    } catch (e) {
        return result(false, 500, e.message || "")
    }

    try {
        const otherRow = await prisma.link_user_friends.findUnique({
            where: {
                user_id_user_id_1: {
                    user_id: wantedId,
                    user_id_1: requesterId
                }
            }
        })
    } catch (e) {
        return result(false, 500, e.message || "")
    }

    const own = ownRow ? ownRow.statut : FriendStatut.NON_FRIEND
    const other = otherRow ? otherRow.statut : FriendStatut.NON_FRIEND

    return {own, other}
}

export default async function sendRequest(server) {
    server.post('/:name', async (request, reply) => {
        const requesterId = request.user.user_id
        const wantedName = request.params.name

        await sendFriendRequest(requesterId, wantedName)
    })
}
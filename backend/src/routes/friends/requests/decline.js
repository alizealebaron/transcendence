/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* decline.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 12:46:32 by rruiz           #+#    #+#              */
/* Updated: 2026/11/06 10:16:51 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../../../utils/return_result.js"
import getFriendRelation from "../../../utils/get_relation.js"
import { FriendStatut } from "../../../../ORM/generated/prisma/index.js"
import prisma from "../../../lib/prisma.js"
import {idCheck} from "../../../utils/id_check.js"

async function declineFriendRequest(requesterId, friendId) {
    // Check si le friend id est valid.
    const idValid = await idCheck(friendId)
    if (!idValid.ok) {
        return idValid
    }

    // Si on essaye de s'auto pas avoir en ami (bizarre).
    if (requesterId == friendId) {
        return result(false, 400, "You cannot add yourself as a friend.")
    }

    // Récupération de l'etat de la relation entre les 2 users.
    const {requesterRelationState} = await getFriendRelation(requesterId, friendId)
    // Si l'etat de la relation nous plait pas, on fait une erreur.
    if (requesterRelationState === null || requesterRelationState === FriendStatut.NON_FRIEND || requesterRelationState === FriendStatut.PENDING) {
        return result(false, 409, "There are no pending friend requests.")
    }

    // Si ils sont amis, une erreur.
    if (requesterRelationState === FriendStatut.FRIEND) {
        return result(false, 409, "You are friends with this person.")
    }

    // Si il a une demande d'ami reçu.
    if (requesterRelationState === FriendStatut.INVITE_RECEIVED) {
        try {
            await notBeFriend(requesterId, friendId)
        } catch (e) {
            return result(false, 500, e.message || "The friend request could not be declined.")
        }

        return result(true, 200, "Congratulations, you are NOT friends.")
    }

    return result(false, 500, "Unexpected friend state error.")
}

// Fonction pour enlever la relation entre les 2 users.
async function notBeFriend(requesterId, friendId) {
    // prisma.$transaction permet d'exécuter plusieurs requêtes en une seule fois,
    // si une requête échoue, elles echouent toutes.
    await prisma.$transaction([
        // prisma.upsert permet de mettre à jour un objet s'il existe déjà, ou de le créer s'il n'existe pas
        // en une seule opération.
        prisma.link_user_friends.upsert({
            where:  {
                user_id_user_id_1: {
                    user_id: requesterId,
                    user_id_1: friendId
                }
            },
            create: {
                user_id: requesterId,
                user_id_1: friendId
            },
            update: {
                statut: FriendStatut.NON_FRIEND
            }
        }),

        prisma.link_user_friends.upsert({
            where:  {
                user_id_user_id_1: {
                    user_id: friendId,
                    user_id_1: requesterId
                }
            },
            create: {
                user_id: friendId,
                user_id_1: requesterId
            },
            update: {
                statut: FriendStatut.NON_FRIEND
            }
        })
    ])
}

export default async function declineRequest(server) {
    server.post('/:id', async (request, reply) => {
        const requesterId = request.user.user_id
        const friendId = Number(request.params.id)

        const declinedRequest = await declineFriendRequest(requesterId, friendId)

        const response = {isError: !declinedRequest.ok, code: declinedRequest.code, status: declinedRequest.status}

        return reply.code(response.code).send(response)
    })
}
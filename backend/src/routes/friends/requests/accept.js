/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* accept.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:30:06 by rruiz           #+#    #+#              */
/* Updated: 2026/10/16 09:18:47 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../../../utils/return_result.js"
import {isValidId} from "../../../utils/validators.js"
import getFriendRelation from "../../../utils/get_relation.js"
import { FriendStatut } from "../../../../ORM/generated/prisma/index.js"
import prisma from "../../../lib/prisma.js"

async function acceptFriendRequest(requesterId, friendId) {
    // Verification de si friendId est bien un int.
    if (!Number.isInteger(friendId)) {
        return result(false, 400, "Id must be a integer.")
    }

    // Si l'ami n'existe pas.
    let exist
    try {
        exist = await isValidId(friendId)
    } catch (e) {
        return result(false, 500, e.message || "User lookup failed.")
    }

    if (!exist) {
        return result(false, 404, "User not found.")
    }

    // Si on essaye de s'auto ajouter en ami (victime).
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
        return result(false, 409, "You are already friends with this person.")
    }

    // Si il a une demande d'ami reçu.
    if (requesterRelationState === FriendStatut.INVITE_RECEIVED) {
        try {
            await beFriend(requesterId, friendId)
        } catch (e) {
            return result(false, 500, e.message || "The friendship failed.")
        }

        return result(true, 200, "Congratulations, you are friends.")
    }

    return result(false, 500, "Unexpected friend state error.")
}

// Fonction pour creer une amitié (c'est beau l'amour).
async function beFriend(requesterId, friendId) {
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
                statut: FriendStatut.FRIEND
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
                statut: FriendStatut.FRIEND
            }
        })
    ])
}

export default async function acceptRequest(server) {
    server.post('/:id', async (request, reply) => {
        const requesterId = request.user.user_id
        const friendId = Number(request.params.id)

        const acceptedRequest = await acceptFriendRequest(requesterId, friendId)

        const response = {isError: !acceptedRequest.ok, code: acceptedRequest.code, status: acceptedRequest.status}

        return reply.code(response.code).send(response)
    })
}
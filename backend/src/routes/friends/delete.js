/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* delete.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/16 09:30:36 by rruiz           #+#    #+#              */
/* Updated: 2026/11/06 12:43:05 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import {idCheck} from "../../utils/id_check.js"
import getFriendRelation from "../../utils/get_relation.js"
import { FriendStatut } from "../../../ORM/generated/prisma/index.js"
import result from "../../utils/return_result.js"
import prisma from "../../lib/prisma.js"

async function deleteFriendship(requesterId, friendId) {
    // Check si le friendId est valid.
    const idValid = await idCheck(friendId)
    if (!idValid.ok) {
        return idValid
    }

    // Si on est schizo et qu'on veut s'auto supprimer des ces amis. Impossible à faire et erreur impossible à avoir.
    if (requesterId == friendId) {
        return result(false, 400, "Hi, are you familiar with schizophrenia? If not, schizophrenia is a psychiatric condition that alters one’s perception of reality, as well as one’s thoughts, emotions, and behavior. One of its primary symptoms involves experiencing hallucinations, such as hearing voices. If you feel as though you might not be on good terms with yourself, it is possible that you could be experiencing some form of schizophrenia. Please consider seeking a professional consultation; you can also call 0800 1111 or 116 123 to ask for help. Take care of yourself, and ensure that you do not put yourself or others in danger. Furthermore, if you know someone who might be living with schizophrenia, you can call 0300 5000 927 to seek advice and find ways to support that person.")
    }

    // On peux pas supp un ami qu'on a pas.
    const {requesterRelationState} = await getFriendRelation(requesterId, friendId)
    if (requesterRelationState === undefined || requesterRelationState === null || requesterRelationState === FriendStatut.INVITE_RECEIVED || requesterRelationState === FriendStatut.PENDING || requesterRelationState === FriendStatut.NON_FRIEND) {
        return result(false, 400, "You are not friends.")
    }

    // Supp si on est ami.
    if (requesterRelationState === FriendStatut.FRIEND) {
        try {
            await beNonFriend(requesterId, friendId)
        } catch (e) {
            return result(false, 500, e.message || "Friendship could not be deleted.")
        }

        return result(true, 200, "Friendship deleted.")
    }


    return result(false, 500, "Unexpected friend state error.")
}

async function beNonFriend(requesterId, friendId) {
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

export default async function deleteFriend(server) {
    server.delete('/:id', async (request, reply) => {
        const userId = request.user.user_id
        const friendId = Number(request.params.id)
    
        const deletedFriend = await deleteFriendship(userId, friendId)

        const response = {isError: !deletedFriend.ok, code: deletedFriend.code, status: deletedFriend.status}

        return reply.code(response.code).send(response)
    })
}


/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* send_request.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:30:12 by rruiz           #+#    #+#              */
/* Updated: 2026/10/13 14:02:13 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"
import {FriendStatut} from "../../../ORM/generated/prisma/index.js"

// Permet d'envoyer une demande d'ami en vérifiant tout (aled) et en renvoyant des erreurs si besoin.
async function sendFriendRequest(requesterId, friendName) {
    // Retrouver l'ami par rapport à son nom et si il y a une erreur, pas crash.
    let friendId = null
    try {
        friendId = await getIdByName(friendName)
    } catch (e) {
        return result(false, 500, e.message || "User lookup failed.")
    }

    // Si l'ami n'existe pas.
    if (friendId === null) {
        return result(false, 404, "User not found.")
    }

    // Si on essaye de s'auto ajouter en ami (victime).
    if (requesterId == friendId) {
        return result(false, 400, "You cannot send a friend request to yourself.")
    }

    let requesterRelationState

    // Récuperer la relation du user faisant la requête d'ami
    try {
        ({requesterRelationState} = await getFriendRelation(requesterId, friendId))
    } catch (e) {
        return result(false, 500, e.message || "Friend relation lookup failed.")
    }

    // Si le user essaye de demander en ami un gars qui est deja son ami.
    if (requesterRelationState === FriendStatut.FRIEND) {
        return result(false, 409, "You are already friends.")
    }

    // Si le user essaye de ré-envoyer une demande à quelqu'un (forceur).
    if (requesterRelationState === FriendStatut.PENDING) {
        return result(false, 409, "You have already sent a friend request.")
    }

    // Si le user demande en ami un gars qui lui à deja envoyer une demande d'ami.
    // Décision faites de les mettre en ami ducoup, c'est logique parce que si ils veulent tous
    // les deux etres amis, bah autant les mettre ami.
    if (requesterRelationState === FriendStatut.INVITE_RECEIVED) {
        try {
            await setRelation(requesterId, friendId, FriendStatut.FRIEND, FriendStatut.FRIEND)
        } catch (e) {
            return result(false, 500, e.message || "Friend request Failed.")
        }

        return result(true, 200, "Friend request accepted.")
    }

    // Si le user et l'autre ne sont pas amis, bah on creer la demande, logique.
    if (requesterRelationState === FriendStatut.NON_FRIEND) {
        try {
            await setRelation(requesterId, friendId, FriendStatut.PENDING, FriendStatut.INVITE_RECEIVED)
        } catch (e) {
            return result(false, 500, e.message || "Friend request Failed.")
        }

        return result(true, 200, "Friend request sent.")
    }

    return result(false, 500, "Unexpected friend state error.")
}

// Met à jour la relation entre le requester et le friend.
async function setRelation(requesterId, friendId, requesterStatut, friendStatut) {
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
                user_id_1: friendId,
                statut: requesterStatut
            },
            update: {
                statut: requesterStatut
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
                user_id_1: requesterId,
                statut: friendStatut
            },
            update: {
                statut: friendStatut
            }
        })
    ])
}

// Retourne l'Id du user en utilisant son nom pour le retrouver.
async function getIdByName(name) {
    const userId = await prisma.user_showdown.findUnique({
        where: {
            user_name: name
        },
        select: {
            user_id: true
        }
    })

    if (userId === null){
        return null
    }

    return userId.user_id
}

// Retourne l'etat de la relationentre 2 users.
async function getFriendRelation(requesterId, friendId) {
    const requesterRelation = await prisma.link_user_friends.findFirst({
        where: {
            user_id: requesterId,
            user_id_1: friendId
        },
        select: {
            statut: true
        }
    })

    return {
        requesterRelationState: requesterRelation?.statut ?? FriendStatut.NON_FRIEND
    }
}

export default async function sendRequest(server) {
    server.post('/:name', async (request, reply) => {
        const requesterId = request.user.user_id
        const friendName = request.params.name

        const friendRequest = await sendFriendRequest(requesterId, friendName)

        const response = {isError: !friendRequest.ok, code: friendRequest.code, status: friendRequest.status}

        return reply.code(friendRequest.code).send(response)
    })
}
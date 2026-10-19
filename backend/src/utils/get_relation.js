/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get_relation.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/15 16:36:11 by rruiz           #+#    #+#              */
/* Updated: 2026/10/15 17:09:18 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import { FriendStatut } from "../../ORM/generated/prisma/index.js"

// Retourne l'etat de la relationentre 2 users.
export default async function getFriendRelation(requesterId, friendId) {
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
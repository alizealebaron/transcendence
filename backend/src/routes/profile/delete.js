/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* delete.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 14:21:01 by rruiz           #+#    #+#              */
/* Updated: 2026/10/20 14:26:32 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"
import { removeAvatar } from "../../utils/avatar.js"

async function deleteUserDb(userId) {
    // Recupere le nom de fichier de l'avatar AVANT la suppression en db,
    // une fois la ligne supprimee on ne peut plus le recuperer.
    let avatarFileName
    try {
        const user = await prisma.user_showdown.findUnique({
            where: {
                user_id: userId
            },
            select: {
                user_avatar: true
            }
        })

        if (user === null) {
            return result(false, 404, "User not found.")
        }
        avatarFileName = user.user_avatar
    } catch (e) {
        return result(false, 500, "User deletion failed.")
    }

    try {
        await prisma.user_showdown.delete({
            where: {
                user_id: userId
            }
        })
    } catch (e) {
        // La db n'a pas ete modifiee, on laisse le fichier sur le disque.
        return result(false, 500, "User deletion failed.")
    }

    // Le compte est supprime, on supprime son fichier d'avatar.
    // removeAvatar gere deja placeholder.png, null et fichier absent.
    await removeAvatar(avatarFileName)

    return result(true, 200, "User has been deleted.")
}

export default async function deleteUser(server) {
    server.delete('/', async (request, reply) => {
        const userId = request.user.user_id

        let deleteUser
        try{
            deleteUser = await deleteUserDb(userId)
        } catch (e) {
            return result(false, 500, "Unexpected error while deleting the user.")
        }
        return deleteUser
    })
}
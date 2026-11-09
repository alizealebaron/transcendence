/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* delete.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 14:21:01 by rruiz           #+#    #+#              */
/* Updated: 2026/10/26 23:11:17 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"
import { removeAvatar } from "../../utils/avatar.js"
import { closeUserSockets } from "../../utils/connections.js"
import { isFilledString } from "../../utils/validators.js"
import bcrypt from "bcryptjs"

async function deleteUserDb(userId, body) {
    const passwordCheck = await checkPassword(userId, body)
    if (!passwordCheck.ok) {
        return passwordCheck
    }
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

    closeUserSockets(userId, 4001, "User deleted.")

    return result(true, 200, "User has been deleted.")
}

async function checkPassword(userId, body) {
    const userPassword = body.user_password
    if (!isFilledString(userPassword)) {
        return result(false, 400, "Need password to delete an account.")
    }

    let user
    try {
        user = await prisma.user_showdown.findUnique({
            where: {
                user_id: userId
            },
            select: {
                user_password: true
            }
        })
    } catch (e) {
        return result(false, 500, "Error during password checking.")
    }

    if (user === null) {
        return result(false, 404, "User not found.")
    }

    let password
    try {
        password = await bcrypt.compare(userPassword, user.user_password)
    } catch (e) {
        return result(false, 500, "Error during password checking.")
    }

    if (!password) {
        return result(false, 400, "Password not good.")
    }

    return result(true, 200, "Password is good")
}

export default async function deleteUser(server) {
    server.delete('/', async (request, reply) => {
        const userId = request.user.user_id

        const body = request.body ?? {}

        let deleted
        try {
            deleted = await deleteUserDb(userId, body)
        } catch (e) {
            const response = {isError: true, code: 500, status: "Unexpected error while deleting the user."}
            return reply.code(response.code).send(response)
        }

        if (deleted.ok) {
            reply.clearCookie('session_token', {path: '/'})
        }
        const response = {isError: !deleted.ok, code: deleted.code, status: deleted.status}
        return reply.code(response.code).send(response)
    })
}

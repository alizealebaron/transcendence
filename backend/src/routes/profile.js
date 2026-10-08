/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* profile.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/08 13:31:59 by rruiz           #+#    #+#              */
/* Updated: 2026/10/08 17:42:04 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../utils/return_result.js"
import prisma from "../lib/prisma.js"

// Renvoie le profil d'un utilisateur. L'email est aussi renvoyer si l'utilisateurr consulte son propre profil.
async function getProfile(userId, requesterId) {
    if (!Number.IsInteger(userId)) {
        return result(false, 400, "Id must be a number.")
    }

    const fields = {
        user_id: true,
        user_name: true,
        user_avatar: true,
        user_win: true,
        user_loose: true,
        user_language: true,
        user_elo: true,
        user_role: true,
        user_email: false
    }

    if (userId == requesterId) {
        fields.user_email = true
    }

    let user = null
    try {
        user = await prisma.user_showdown.findUnique({
            where: {user_id: userId},
            select: fields
        })
    } catch(e) {
        return result(false, 500, e.message || "Profile retrieval failed.")
    }

    if (user == null) {
        return result(false, 400, "User not found.")
    }

    const foundUser = result(true, 200, "User found.")
    foundUser.user = user
    return foundUser
}

export default async function getUser(server) {
    // GET /api/profile : son propre profil.
    server.get('/', async (request, reply) => {
        const requesterId = request.user.user_id

        const profile = await getProfile(requesterId, requesterId)

        const response = {isError: !profile.ok, code: profile.code, status: profile.status}
        if (profile.ok == true) {
            response.profile = profile.profile
        }

        return reply.code(profile.code).send(response)
    })

    // GET /api/profile/:id : le profil d'un autre joueur.
    server.get('/:id', async (request, reply) => {
        const requesterId = request.user.user_id
        const wantedId = Number(request.params.id)

        const profile = await getProfile(wantedId, requesterId)

        const response = {isError: !profile.ok, code: profile.code, status: profile.status}
        if (profile.ok == true) {
            response.profile = profile.profile
        }

        return reply.code(profile.code).send(response)
    })
}


// 468985ef-f9cd-420b-8f6a-2613234db29e

// curl -X GET http://localhost:3001/api/profile -H "Content-Type: application/json" -H "Authorization: Bearer 468985ef-f9cd-420b-8f6a-2613234db29e"
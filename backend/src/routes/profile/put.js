/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* put.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/09 12:49:00 by rruiz           #+#    #+#              */
/* Updated: 2026/11/28 17:52:31 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import bcrypt from "bcryptjs"
import result from "../../utils/return_result.js"
import {emailValidation, isFilledString, nameValidation, passwordValidation} from "../../utils/validators.js"
import prisma from "../../lib/prisma.js"
import { Language } from "../../../ORM/generated/prisma/index.js"

// Construction d'un objet qui corresponds au changement à appliquer sur le user.
async function buildChanges(userId, body) {
    const changes = {}
    let changesCount = 0

    let user
    try {
        user = await getUser(userId)
    } catch (e) {
        return result(false, 500, e.message || "Retrieve user infos failed.")
    }

    // Test du nouveau name si il y a. Si un test ne réussi pas,
    // une erreur est renvoyée sinon, le nouveau name est enregistré dans changes.
    if (body.user_name !== undefined) {
        if (!isFilledString(body.user_name)) {
            return result(false, 400, "Invalid field, name must be non-empty.")
        }

        const nameCheck = nameValidation(body.user_name)
        if (!nameCheck.ok) {
            return nameCheck
        }

        try {
            const nameTaken = await prisma.user_showdown.findUnique({
                where: {
                    user_name: body.user_name
                },
                select: {
                    user_id: true
                },
            })
            
            if (nameTaken != null) {
                return result(false, 409, "Name is already used.")
            }
        } catch (e) {
            return result(false, 500, e.message || "Availability check failed.")
        }

        changes.user_name = body.user_name
        changesCount += 1
    } else {
        changes.user_name = user.user_name
    }

    // Test du nouveau email si il y a. Si un test ne réussi pas,
    // une erreur est renvoyée sinon, le nouveau email est enregistré dans changes.
    if (body.user_email !== undefined) {
        if (!isFilledString(body.user_email)) {
            return result(false, 400, "Invalid field, email must be non-empty.")
        }

        const emailCheck = emailValidation(body.user_email)
        if (!emailCheck.ok) {
            return emailCheck
        }

        try {
            const emailTaken = await prisma.user_showdown.findUnique({
                where: {user_email: body.user_email},
                select: {user_id: true},
            })

            if (emailTaken != null) {
                return result(false, 409, "Email is already used.")
            }
        } catch (e) {
            return result(false, 500, e.message || "Availability check failed.")
        }

        changes.user_email = body.user_email
        changesCount += 1
    } else {
        changes.user_email = user.user_email
    }

    // Test du nouveau password si il y a. Si un test ne réussi pas,
    // une erreur est renvoyée sinon, le nouveau password est enregistré dans changes.
    if (body.user_password !== undefined) {
        if (!isFilledString(body.user_password)) {
            return result(false, 400, "Invalid field, password must be non-empty.")
        }

        const passwordCheck = passwordValidation(body.user_password)
        if (!passwordCheck.ok) {
            return passwordCheck
        }

        changes.user_password = await bcrypt.hash(body.user_password, 10)
        changesCount += 1
    } else {
        changes.user_password = user.user_password
    }

    if (body.user_language !== undefined) {
        if (!Object.values(Language).includes(String(body.user_language).toUpperCase())) {
            return result(false, 400, "Invalid field, language must be valid.")
        }

        changes.user_language = String(body.user_language).toUpperCase()
        changesCount += 1
    } else {
        changes.user_language = user.user_language
    }
    
    // Si aucun changement n'est à faire, alors on renvoie une erreur.
    if (changesCount === 0) {
        return result(false, 400, "No valid field to update.")
    }

    changes.user_role = user.user_role
    changes.user_win = user.user_win
    changes.user_loose = user.user_loose
    changes.user_elo = user.user_elo
    changes.user_avatar = user.user_avatar
    changes.user_token = user.user_token

    const built = result(true, 200, "Valid changes.")
    built.changes = changes
    return built
}

async function getUser(userId) {
    const user = await prisma.user_showdown.findUnique({
        where: {
            user_id: userId
        }
    })

    return user
}


async function putProfile(userId, body) {
    const builtChanges = await buildChanges(userId, body)
    if (!builtChanges.ok) {
        return builtChanges
    }

    try {
        const updated = await prisma.user_showdown.update({
            where: {
                user_id: userId
            },
            data: builtChanges.changes,
            select: {
                user_id: true,
                user_name: true,
                user_email:true,
                user_avatar: true,
                user_language:true
            }
        })

        const updatedProfile = result(true, 200, "Profile updated.")
        updatedProfile.profile = updated
        return updatedProfile
    } catch (e) {
        if (e?.code === "P2002") {
            return result(false, 409, "E-mail or Username already exist.")
        }
        return result(false, 500, e.message || "Profile update failed.")
    }
}

export default async function putUser(server) {
    // PUT /api/profile : remplacement du profil de l'utilisateur connecté.
    server.put('/', async (request, reply) => {
        const userId = request.user.user_id
        // Récuperation des variable dans la requête.
        const body = request.body ?? {}

        const put = await putProfile(userId, body)

        const response = {isError: !put.ok, code: put.code, status: put.status}
        if (put.ok) {
            response.profile = put.profile
        }

        return reply.code(response.code).send(response)
    })
}

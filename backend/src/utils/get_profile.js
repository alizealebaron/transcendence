/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get_profile.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 10:05:58 by rruiz           #+#    #+#              */
/* Updated: 2026/10/30 10:15:07 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "./return_result.js"
import prisma from "../lib/prisma.js"

// Renvoie le profil d'un utilisateur. L'email est aussi renvoyé si l'utilisateur consulte son propre profil.
// userId est un user_id déjà résolu, l'identifiant brut (id ou username) est traité par resolveUserId.
export async function getProfile(userId, requesterId) {
    if (!Number.isInteger(userId)) {
        return result(false, 500, "Invalid user id.")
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
        return result(false, 404, "User not found.")
    }

    const foundUser = result(true, 200, "User found.")
    foundUser.profile = user
    return foundUser
}

export async function resolveUserId(param) {
    const number = Number(param)

    if (Number.isInteger(number) && number > 0 && String(number) === param) {
        const id = await prisma.user_showdown.findUnique({
            where: {
                user_id: number
            },
            select: {
                user_id: true
            }
        })
        if (id) {
            return id.user_id
        }
    }

    // Repli : l'identifiant est peut-être un username (y compris s'il est numérique).
    const name = await prisma.user_showdown.findUnique({
        where: {
            user_name: param
        },
        select: {
            user_id: true
        }
    })

    return name ? name.user_id : null
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* register.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:26:01 by rruiz           #+#    #+#              */
/* Updated: 2026/10/09 14:28:06 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import bcrypt from "bcryptjs"
import { Language, Role } from "../../../ORM/generated/prisma/index.js"
import result from "../../utils/return_result.js"
import {isFilledString, passwordValidation, emailValidation} from "../../utils/validators.js"

// Récupère la liste des langues disponibles depuis Prisma.
const languages = Object.values(Language)

// Vérifie que tous les champs obligatoires sont présents.
function check_fields(name, email, password, avatar) {
    if (!isFilledString(name))      return result(false, 400, "Invalid field: name is required.")
    if (!isFilledString(email))     return result(false, 400, "Invalid field: email is required.")
    if (!isFilledString(password))  return result(false, 400, "Invalid field: password is required.")
    if (!isFilledString(avatar))    return result(false, 400, "Invalid field: avatar is required.")
    return null
}

async function registerUser(name, email, password, language, avatar) {
    const invalid = check_fields(name, email, password, avatar)
    if (invalid != null) {
        return invalid
    }

    const emailCheck = await emailValidation(email)
    if (emailCheck.ok == false) {
        return result(emailCheck.ok, emailCheck.code, emailCheck.status)
    }

    const passwordCheck = await passwordValidation(password)
    if (passwordCheck.ok == false) {
        return result(false, passwordCheck.code, passwordCheck.status)
    }
    // Hachage du mot de passe.
    password = await bcrypt.hash(password, 10)

    const userLanguage = languages.includes(language) ? language : Language.ENGLISH

    try {
        // Création de l'utilisateur en base via Prisma.
        const user_showdown = await prisma.user_showdown.create({
            data: {
                user_name: name,
                user_email: email,
                user_password: password,
                user_role: Role.USER,
                user_win: 0,
                user_loose: 0,
                user_elo: 1000,
                user_language: userLanguage,
                user_avatar: avatar,
            },
        })
        return result(true, 201, "Created user: "+user_showdown.user_name)
    }   catch (e) {
        if (e?.code === 'P2002') {
            return result(false, 409, "E-mail or Username already exist.")
        }
        else {
            return result(false, 500, e.message || "An unexpected error occurred.")
        }
    }
}

// Route Fastify pour gérer la requête POST d'inscription.
export default async function register(server) {
    server.post('/', async (request, reply) => {
        // Extrait le nom, l'e-mail, le mot de passe, la langue et l'avatar du corps de la requête.
        const {name, email, password, language, avatar} = request.body ?? {}

        const created = await registerUser(name, email, password, language, avatar)

        // Envoie la réponse HTTP au client.
        return reply.code(created.code).send({isError: !created.ok, code: created.code, status: created.status})
    })
}

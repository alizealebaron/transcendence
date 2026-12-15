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
import {isFilledString, passwordValidation, emailValidation, nameValidation} from "../../utils/validators.js"
import { getRandomAvatar } from "../../utils/avatar.js"

// Récupère la liste des langues disponibles depuis Prisma.
const languages = Object.values(Language)

// Vérifie que tous les champs obligatoires sont présents.
function check_fields(name, email, password) {
    if (!isFilledString(name))      return result(false, 400, "Invalid field: name is required.")
    if (!isFilledString(email))     return result(false, 400, "Invalid field: email is required.")
    if (!isFilledString(password))  return result(false, 400, "Invalid field: password is required.")
    return null
}

async function registerUser(name, email, password, language) {
    const invalid = check_fields(name, email, password)
    if (invalid != null) {
        return invalid
    }

    const taken = await checkAlreadyExist(name, email)
    if (taken != null) {
        return taken
    }

    const nameCheck = nameValidation(name)
    if (!nameCheck.ok) {
        return nameCheck
    }

    const emailCheck = emailValidation(email)
    if (emailCheck.ok == false) {
        return result(emailCheck.ok, emailCheck.code, emailCheck.status)
    }

    const passwordCheck = passwordValidation(password)
    if (passwordCheck.ok == false) {
        return result(false, passwordCheck.code, passwordCheck.status)
    }
    // Hachage du mot de passe.
    password = await bcrypt.hash(password, 10)

    const userLanguage = languages.includes(String(language).toUpperCase()) ? String(language).toUpperCase() : Language.EN

    const userAvatar = getRandomAvatar()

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
                user_avatar: userAvatar,
            },
        })
        return result(true, 201, "Created user: "+user_showdown.user_name)
    } catch (e) {
        return result(false, 500, e.message || "An unexpected error occurred.")
    }
}

// Vérifie que le nom et l'email ne sont pas déjà pris.
async function checkAlreadyExist(name, email) {
    try {
        const nameTaken = await prisma.user_showdown.findUnique({
            where: {user_name: name},
            select: {user_id: true},
        })
        if (nameTaken != null) {
            return result(false, 409, "Name is already used.")
        }

        const emailTaken = await prisma.user_showdown.findUnique({
            where: {user_email: email},
            select: {user_id: true},
        })
        if (emailTaken != null) {
            return result(false, 409, "Email is already used.")
        }
    } catch (e) {
        return result(false, 500, e.message || "Availability check failed.")
    }
    return null
}

// Route Fastify pour gérer la requête POST d'inscription.
export default async function register(server) {
    server.post('/', async (request, reply) => {
        // Extrait le nom, l'e-mail, le mot de passe, la langue et l'avatar du corps de la requête.
        const {name, email, password, language} = request.body ?? {}

        const created = await registerUser(name, email, password, language)

        // Envoie la réponse HTTP au client.
        return reply.code(created.code).send({isError: !created.ok, code: created.code, status: created.status})
    })
}

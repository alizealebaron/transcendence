/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* register.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:26:01 by rruiz           #+#    #+#              */
/* Updated: 2026/10/06 10:42:15 by shadox          ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import bcrypt from "bcryptjs"
import { Language, Role } from "../../ORM/generated/prisma/index.js"
import result from "../utils/return_result.js"

// Récupère la liste des langues disponibles depuis Prisma.
const languages = Object.values(Language)

// Vérifie qu'une valeur est une chaîne non vide.
function is_filled_string(value) {
    if (typeof value === "string" && value.length > 0) {
        return true
    }
    return false
}

// Vérifie que tous les champs obligatoires sont présents.
function check_fields(name, email, password, avatar) {
    if (!is_filled_string(name))      return result(false, 400, "Invalid field: name is required.")
    if (!is_filled_string(email))     return result(false, 400, "Invalid field: email is required.")
    if (!is_filled_string(password))  return result(false, 400, "Invalid field: password is required.")
    if (!is_filled_string(avatar))    return result(false, 400, "Invalid field: avatar is required.")
    return null
}

async function registerUser(name, email, password, language, avatar) {
    const invalid = check_fields(name, email, password, avatar)
    if (invalid != null) {
        return invalid
    }

    const emailCheck = await email_validation(email)
    if (emailCheck.ok == false) {
        return result(emailCheck.ok, emailCheck.code, emailCheck.status)
    }

    const passwordCheck = await password_validation(password)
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

// Vérifie la robustesse du mot de passe selon plusieurs règles de sécurité.
async function password_validation(password) {
    var lowerCaseLetters = /[a-z]/g;
    if (!password.match(lowerCaseLetters)) {
        return result(false, 400, "Invalid password, must contain at least 1 lowercase letter.")
    }
    var upperCaseLetters = /[A-Z]/g;
    if (!password.match(upperCaseLetters)) {
        return result(false, 400, "Invalid password, must contain at least 1 uppercase let.")
    }
    var numbers = /[0-9]/g;
    if (!password.match(numbers)) {
        return result(false, 400, "Invalid password, must contain at least 1 number.")
    }
    if (!(password.length >= 8)) {
        return result(false, 400, "Invalid password, password is too short, must be at least 8 characters.")
    }
    return result(true, 200, "Valid Password.")
}

// Valide le format de l'adresse e-mail.
async function email_validation(email) {
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) == null) {
        return result(false, 400, "Invalid Email.")
    }
    return result(true, 200, "Valid Email.")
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

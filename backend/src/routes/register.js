/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* register.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:26:01 by rruiz           #+#    #+#              */
/* Updated: 2026/10/05 14:52:51 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import bcrypt from "bcryptjs"
import { Language, Role } from "../../ORM/generated/prisma/index.js"

// Retrieve the list of available languages ​​from Prisma.
const languages = Object.values(Language)

// Utility to standardize response formats (success or error).
function result(ok, code, status) {
    return {"ok": ok, "code": code, "status": status}
}

// Checks if a value is a non-empty string.
function is_filled_string(value) {
    if (typeof value === "string" && value.length > 0) {
        return true
    }
    return false
}

// Ensures that all mandatory fields are present.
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
    // Password hashing.
    password = await bcrypt.hash(password, 10)

    const userLanguage = languages.includes(language) ? language : Language.ENGLISH

    try {
        // Create the user in the database using Prisma.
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

// Checks password strength against several security rules.
async function password_validation(password) {
    if (!password) {
        return result(false, 400, "Invalid password, it must not be empty.")
    }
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

// Validates the email address format.
async function email_validation(email) {
    if (!email) {
        return result(false, 400, "Invalid Email, it must not be empty.")
    }
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) == null) {
        return result(false, 400, "Invalid Email.")
    }
    return result(true, 200, "Valid Email.")
}

// Fastify route to handle the registration POST request.
export default async function register(server) {
    server.post('/', async (request, reply) => {
        const {name, email, password, language, avatar} = request.body ?? {}

        const created = await registerUser(name, email, password, language, avatar)

        return reply.code(created.code).send({isError: !created.ok, code: created.code, status: created.status})
    })
}

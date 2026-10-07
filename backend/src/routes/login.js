/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* login.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/06 08:01:25 by shadox          #+#    #+#              */
/* Updated: 2026/10/06 10:38:40 by shadox          ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js"
import bcrypt from "bcryptjs"
import result from "../utils/return_result.js"
import {randomUUID} from "node:crypto"

// Checks if a value is a non-empty string.
function is_filled_string(value) {
    if (typeof value === "string" && value.length > 0) {
        return true
    }
    return false
}

// Ensures that all mandatory fields are present.
function check_fields(name, password) {
    if (!is_filled_string(name))     return result(false, 400, "Invalid field: name is required.")
    if (!is_filled_string(password)) return result(false, 400, "Invalid field: password is required.")
    return null
}

async function loginUser(name, password) {
    const invalid = check_fields(name, password)
    if (invalid != null) {
        return invalid
    }

    // Search for the user in the database using Prisma.
    const valid_user = await prisma.user_showdown.findFirst({
        where: {
            user_name: name,
        },
        select: {
            user_id: true,
            user_name: true,
            user_password: true,
        },
    });

    // If the user is not found, return an error.
    if (valid_user == null) {
        return result(false, 401, "Invalid Username.")
    }

    // // Compare the password with the stored hash using bcrypt.
    const valid_pswd = valid_user.user_password;
    if (await bcrypt.compare(password, valid_pswd) == false) {
        return result(false, 401, "Invalid Password.")
    }

    // Generate a token that no other user already holds, then store it.
    const token = await tokenGeneration()
    if (token == null) {
        return result(false, 500, "Could not generate a session token.")
    }

    try {
        await prisma.user_showdown.update({
            where: { user_id: valid_user.user_id },
            data: { user_token: token },
        })
    } catch (e) {
        return result(false, 500, e.message || "Token registration failed.")
    }

    const logged = result(true, 200, "Connected as "+valid_user.user_name+". Welcome in showdown!")
    logged.token = token
    return logged
}

// Generates a random token and checks that no user already uses it.
// Returns null if no free token could be found.
async function tokenGeneration() {
    const maxLoop = 20
    let token = randomUUID()
    let count = 0
    while (count < maxLoop) {
        const used = await prisma.user_showdown.findFirst({
            where: { user_token: token },
            select: { user_id: true },
        })
        if (used == null) {
            return token
        }
        token = randomUUID()
        count++
    }
    return null
}

// Fastify route to handle login POST request.
export default async function login(server) {
    server.post('/', async (request, reply) => {
        // Extracts the name and password from the request body.
        const {name, password} = request.body ?? {}

        const logged = await loginUser(name, password)

        const response = {isError: !logged.ok, code: logged.code, status: logged.status}
        if (logged.ok == true && logged.token != null) {
            response.token = logged.token
        }

        // Sends the HTTP response to the client.
        return reply.code(logged.code).send(response)
    })
}

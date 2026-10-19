/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* login.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/06 08:01:25 by shadox          #+#    #+#              */
/* Updated: 2026/10/15 15:42:10 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import bcrypt from "bcryptjs"
import result from "../../utils/return_result.js"
import {randomUUID} from "node:crypto"
import {isFilledString} from "../../utils/validators.js"

// Vérifie que tous les champs obligatoires sont présents.
function check_fields(name, password) {
    if (!isFilledString(name))     return result(false, 400, "Invalid field: name is required.")
    if (!isFilledString(password)) return result(false, 400, "Invalid field: password is required.")
    return null
}

async function loginUser(name, password) {
    const invalid = check_fields(name, password)
    if (invalid != null) {
        return invalid
    }

    // Recherche de l'utilisateur en base via Prisma.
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

    // Si l'utilisateur est introuvable, renvoie une erreur.
    if (valid_user == null) {
        return result(false, 401, "Invalid Username.")
    }

    // Compare le mot de passe avec le hash stocké via bcrypt.
    const valid_pswd = valid_user.user_password;
    if (await bcrypt.compare(password, valid_pswd) == false) {
        return result(false, 401, "Invalid Password.")
    }

    // Génère un token que aucun autre utilisateur ne détient déjà, puis le stocke.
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

// Génère un token aléatoire et vérifie qu'aucun utilisateur l'utilise déjà.
// Retourne null si aucun token libre n'a pu être trouvé.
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

export default async function login(server) {
    server.post('/', async (request, reply) => {
        // Extrait le nom et le mot de passe du corps de la requête.
        const {name, password} = request.body ?? {}

        const logged = await loginUser(name, password)

        const response = {isError: !logged.ok, code: logged.code, status: logged.status}

        if (logged.ok && logged.token != null) {
            // Creer le cookie et ajoute un header 'Set-Cookie' (je crois).
            // Le navigateur devrait normalement le stocker et le renvoyer à chaque requête.
            // arg 1: le nom du cookie.
            // arg 2: la valeur du token.
            reply.setCookie('session_token', logged.token, {
                path: '/',
                httpOnly: true,
                secure: true,
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            })
        }
        // Envoie la réponse HTTP au client.
        return reply.code(logged.code).send(response)
    })
}

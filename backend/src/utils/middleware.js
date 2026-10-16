/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* middleware.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/07 02:29:23 by rruiz           #+#    #+#              */
/* Updated: 2026/10/07 02:37:39 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../lib/prisma.js" 

export default async function middleware(request, reply) {
    // Lit le cookie, si pas valide renvoie une erreur.
    const token = request.cookies.session_token
    if (typeof token != "string" || token.length === 0) {
        const response = {isError: true, code: 401, status: "Missing session cookie."}
        return reply.code(response.code).send(response)
    }

    let user = null
    try {
        user = await prisma.user_showdown.findFirst({
            where: {
                user_token: token
            },
            select: {
                user_id: true,
                user_name: true
            }
        })
    } catch (e) {
        const response = {isError: true, code: 500, status: e.message || "Token verification failed."}
        return reply.code(response.code).send(response)
    }

    // Si la requête a réussi mais qu'aucun utilisateur ne correspond à ce token, l'accès est refusé.
    if (user == null) {
        const response = {isError: true, code: 401, status: "Invalid token."}
        return reply.code(response.code).send(response)
    }

    request.user = user
}

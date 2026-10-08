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

async function middleware(request, reply) {
    // Récupération du header "Authorization" de la requête.
    const header = request.headers.authorization
    // Erreur si le header n'est pas une chaîne de caractères ou est vide.
    if (typeof header != "string") {
        const response = {isError: true, code: 401, status: "Missing Authorization header."}
        return reply.code(response.code).send(response)
    }

    const headerParts = header.split(" ")
    const value = headerParts[0]
    const token = headerParts[1]
    // Vérification du format attendu : exactement deux éléments sont requis, le préfixe "Bearer" et un token non vide.
    if (headerParts.length !== 2 || value !== "Bearer" || token.length == 0) {
        const response = {isError: true, code: 401, status: "Invalid Authorization header, expected: Bearer <token>."}
        return reply.code(response.code).send(response)
    }

    let user = null
    try {
        // Récupère l'utilisateur associé à ce token via Prisma.
        // L'attribut 'select' permet de ne récupérer que les champs strictement nécessaires.
        user = await prisma.user_showdown.findFirst({
            where: {user_token: token},
            select: {user_id: true, user_name: true}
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

export default middleware

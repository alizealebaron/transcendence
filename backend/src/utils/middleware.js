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
    // Retrieving the "Authorization" header from the request.
    const header = request.headers.authorization
    // Error if the header is not a string or empty.
    if (typeof header != "string") {
        const response = {isError: true, code: 401, status: "Missing Authorization header."}
        return reply.code(response.code).send(response)
    }

    const headerParts = header.split(" ")
    const value = headerParts[0]
    const token = headerParts[1]
    // Verification of the expected format: exactly two elements are required—the prefix "Bearer" and a non-empty token.
    if (headerParts.length !== 2 || value !== "Bearer" || token.length == 0) {
        const response = {isError: true, code: 401, status: "Invalid Authorization header, expected: Bearer <token>."}
        return reply.code(response.code).send(response)
    }

    let user = null
    try {
        // Retrieve the user associated with this token using Prisma.
        // The 'select' attribute allows retrieving only the strictly necessary fields.
        user = await prisma.user_showdown.findFirst({
            where: {user_token: token},
            select: {user_id: true, user_name: true}
        })
    } catch (e) {
        const response = {isError: true, code: 500, status: e.message || "Token verification failed."}
        return reply.code(response.code).send(response)
    }

    // If the request succeeded but no user matches this token, access is denied.
    if (user == null) {
        const response = {isError: true, code: 401, status: "Invalid token."}
        return reply.code(response.code).send(response)
    }

    request.user = user
}

export default middleware

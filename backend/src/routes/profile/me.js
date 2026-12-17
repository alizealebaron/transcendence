/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* me.js                                             :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/17 10:11:00 by rruiz           #+#    #+#              */
/* Updated: 2026/12/17 10:44:34 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import { getProfile } from "../../utils/get_profile.js"

export default async function getMe(server) {
    server.get('/', async (request, reply) => {
        let requesterId = request.user?.user_id ?? null

        if (!Number.isInteger(requesterId)) {
            const token = request.cookies?.session_token
            if (typeof token === "string" && token.length > 0) {
                try {
                    const user = await prisma.user_showdown.findFirst({
                        where: { user_token: token },
                        select: { user_id: true }
                    })
                    if (user != null) {
                        requesterId = user.user_id
                    }
                } catch (e) {
                    return reply.code(500).send({
                        isError: true,
                        code: 500,
                        status: e.message || "Token verification failed.",
                        authentificated: false
                    })
                }
            }
        }

        if (!Number.isInteger(requesterId)) {
            return reply.code(200).send({
                isError: false,
                code: 200,
                status: "Not authentificated.",
                authentificated: false
            })
        }

        const profile = await getProfile(requesterId, requesterId)

        if (!profile.ok) {
            return reply.code(profile.code).send({
                isError: true,
                code: profile.code,
                status: profile.status,
                authentificated: false
            })
        }

        return reply.code(200).send({
            isError: false,
            code: 200,
            status: profile.status,
            authentificated: true,
            profile: profile.profile
        })
    })
}

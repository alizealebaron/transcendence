/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* me.js                                             :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/17 10:11:00 by rruiz           #+#    #+#              */
/* Updated: 2026/12/17 10:20:28 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { getProfile } from "../../utils/get_profile.js"

export default async function getMe(server) {
    server.get('/', async (request, reply) => {
        const requesterId = request.user?.user_id ?? null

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

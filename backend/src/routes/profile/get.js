/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/08 13:31:59 by rruiz           #+#    #+#              */
/* Updated: 2026/10/30 10:13:45 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { resolveUserId, getProfile } from "../../utils/get_profile.js"

export default async function getUser(server) {
    // GET /api/user/get : son propre profil.
    server.get('/', async (request, reply) => {
        const requesterId = request.user.user_id

        const profile = await getProfile(requesterId, requesterId)

        const response = {isError: !profile.ok, code: profile.code, status: profile.status}
        if (profile.ok == true) {
            response.profile = profile.profile
        }

        return reply.code(profile.code).send(response)
    })

    // GET /api/user/get/<id|username> : le profil d'un autre joueur.
    server.get('/:idOrName', async (request, reply) => {
        const requesterId = request.user.user_id

        const param = request.params.idOrName

        let wantedId = null
        try {
            wantedId = await resolveUserId(param)
        } catch (e) {
            const response = {isError: true, code: 500, status: e.message || "Profile retrieval failed."}
            return reply.code(response.code).send(response)
        }

        // Aucun utilisateur ne correspond à cet identifiant.
        if (wantedId === null) {
            const response = {isError: true, code: 404, status: "User not found."}
            return reply.code(response.code).send(response)
        }

        const profile = await getProfile(wantedId, requesterId)

        const response = {isError: !profile.ok, code: profile.code, status: profile.status}
        if (profile.ok == true) {
            response.profile = profile.profile
        }

        return reply.code(profile.code).send(response)
    })
}

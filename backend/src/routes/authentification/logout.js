/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* logout.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/07 06:51:03 by rruiz           #+#    #+#              */
/* Updated: 2026/10/08 15:49:15 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"

export default async function logout(server) {
    server.post('/', async (request, reply) => {
        // Récupère l'id de l'utilisateur, défini par le middleware d'authentification.
        const userId = request.user.user_id

        // Supprime le token de session pour invalider l'utilisateur.
        try {
            await prisma.user_showdown.update({
                where: {user_id: userId},
                data: {user_token: null},
            })
        } catch (e) {
            // Renvoie une erreur 500 si la suppression du token échoue.
            const response = {isError: true, code: 500, status: e.message || "Token deletion failed."}
            return reply.code(response.code).send(response)
        }

        // Supprime le cookie en envoyant un header spécifique au navigateur qui l'écrase alors. 
        reply.clearCookie('session_token', {path: '/'})

        // Envoie la réponse HTTP de déconnexion.
        const response = {isError: false, code: 200, status: "See you soon."}
        return reply.code(response.code).send(response)
    })
}

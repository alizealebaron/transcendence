/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* get.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:18:51 by rruiz           #+#    #+#              */
/* Updated: 2026/11/06 15:04:43 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { teamIdCheck } from "../../../utils/id_check.js"

export default async function getTeam(server) {
    server.get('/:id', async (request, reply) => {
        const userId = request.user.user_id

        const teamId = Number(request.params.id)
        
        const teamCheck = await teamIdCheck(userId, teamId)

        return reply.code().send()
    })
}
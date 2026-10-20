/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* delete.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 14:21:01 by rruiz           #+#    #+#              */
/* Updated: 2026/10/20 14:26:32 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../lib/prisma.js"
import result from "../../utils/return_result.js"

async function deleteUserDb(userId) {
    try {
        await prisma.user_showdown.delete({
            where: {
                user_id: userId
            }
        })
    } catch (e) {
        return result(false, 500, "User deletion failed.")
    }

    return result(true, 200, "User has been deleted.")
}

export default async function deleteUser(server) {
    server.delete('/', async (request, reply) => {
        const userId = request.user.user_id

        let deleteUser
        try{
            deleteUser = deleteUserDb(userId)
        } catch (e) {
            return result(false, 500, "Unexpected error while deleting the user.")
        }
        return deleteUser
    })
}
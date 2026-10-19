/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* avatar.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/17 13:24:08 by rruiz           #+#    #+#              */
/* Updated: 2026/10/19 17:42:40 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../../utils/return_result.js"
import { getFileExtension, removeAvatar } from "../../utils/avatar.js"
import prisma from "../../lib/prisma.js"
import { randomUUID } from "node:crypto"
import { writeFile, unlink } from "node:fs/promises"
import { Buffer } from "node:buffer"

async function setNewAvatar(filename) {
    if (file === undefined) {
            return result(false, 400, 'No file uploaded.')
        }

    try {
            const buffer = Buffer.from(file)
        } catch (e) {
            return result(false, 413, e.message)
        }
}

export default async function changeAvatarUser(server) {
    server.post('/', (request, reply) => {
        const filename = request.file()

        const newAvatar = setNewAvatar(filename)
    })
}

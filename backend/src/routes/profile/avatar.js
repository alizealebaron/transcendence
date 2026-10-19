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
import { getAvatarsPath, getFileExtension, removeAvatar } from "../../utils/avatar.js"
import prisma from "../../lib/prisma.js"
import { randomUUID } from "node:crypto"
import { writeFile, unlink } from "node:fs/promises"
import { Buffer } from "node:buffer"

// Fonction principale, change l'avatar en 4 etape:
// lecture du file, verif du type du file, save et update dans la bd.
async function setNewAvatar(request, userId) {
    // Lit le file envoyé dans la requete.
    const upload = await readUpload(request)
    if (!upload.ok) {
        return upload
    }

    // Verif que l'extension du file soit valide.
    const extension = getFileExtension(upload.buffer)
    if (extension === null) {
        return result(false, 400, "Unsupported file type.")
    }

    // Sauvegarde le fichier au bon emplacement.
    const saved = await saveFile(upload.buffer, extension)
    if (!saved.ok) {
        return saved
    }

    // Met a jour l'avatar du user dans la db.
    const updated = await updateAvatarDb(userId, saved.fileName)
    if (!updated.ok) {
        return updated
    }

    // Supprime l'ancien avatar.
    await removeAvatar(updated.oldFileName)

    const changed = result(true, 200, "Avatar changed.")
    changed.fileName = saved.fileName
    return changed
}

// Récupère le fichier de la requête multipart et le lit.
async function readUpload(request) {
    // Récupère le fichier et teste si il est valide
    let upload
    try {
        upload = await request.file()
    } catch (e) {
        return result(false, 400, "Request must be multipart/form-data.")
    }

    // Verif que la requete contient bien un fichier
    if (upload === undefined) {
        return result(false, 400, "No file uploaded.")
    }

    // Lit le contenu du fichier.
    let buffer
    try {
        buffer = await upload.toBuffer()
    } catch (e) {
        // Fichier trop volumineux.
        if (e.code === 'FST_REQ_FILE_TOO_LARGE') {
            return result(false, 413, "File is too large.")
        }
        // Erreur inattendue lors de la lecture du fichier
        return result(false, 500, "File reading failed.")
    }

    const read = result(true, 200, "File read.")
    read.buffer = buffer
    return read
}

// Save le fichier.
async function saveFile(buffer, extension) {
    // Genere un nom de fichier unique (UUID) pour eviter les chemins avec "../" ou autre qui peuvent tout casser
    const newFileName = randomUUID() + "." + extension
    const fullPath = getAvatarsPath(newFileName)

    // Ecrit le fichier sur le disque.
    // le flag wx fait en sort que si le fichier existe deja il y ai une erreur
    try {
        await writeFile(fullPath, buffer, {flag: 'wx'})
    } catch (e) {
        return result(false, 500, "Avatar save failed.")
    }

    const saved = result(true, 200, "Avatar saved.")
    saved.fileName = newFileName
    return saved
}

// Met à jour l'avatar dans ls db. Si ça échoue, supprime le nouveau fichier.
async function updateAvatarDb(userId, newFileName) {
    let oldFileName
    try {
        // Cherche l'utilisateur pour recuperer son ancien avatar.
        const user = await prisma.user_showdown.findUnique({
            where: {user_id: userId},
            select: {user_avatar: true}
        })

        // Utilisateur introuvable : on supprime le nouveau fichier et on retourne une erreur.
        if (user === null) {
            await removeAvatar(newFileName)
            return result(false, 404, "User not found.")
        }

        // Sauvegarde l'ancien nom de fichier pour pouvoir le supprimer plus tard.
        oldFileName = user.user_avatar

        // Met a jour le champ avatar dans la base de donnees.
        await prisma.user_showdown.update({
            where: {user_id: userId},
            data: {user_avatar: newFileName}
        })
    } catch (e) {
        // Si la db fait une erreur, on laisse pas le nouvea file donc on le supp.
        await removeAvatar(newFileName)
        return result(false, 500, "Avatar update failed.")
    }

    // Retourne le succes avec l'ancien nom de fichier a supprimer.
    const updated = result(true, 200, "Avatar updated.")
    updated.oldFileName = oldFileName
    return updated
}

export default async function changeAvatarUser(server) {
    // POST /api/user/avatar : remplacement de l'avatar de l'utilisateur connecté.
    server.post('/', async (request, reply) => {
        const userId = request.user.user_id

        const newAvatar = await setNewAvatar(request, userId)

        const response = {isError: !newAvatar.ok, code: newAvatar.code, status: newAvatar.status}
        if (newAvatar.ok) {
            response.avatar = newAvatar.fileName
        }

        return reply.code(response.code).send(response)
    })
}

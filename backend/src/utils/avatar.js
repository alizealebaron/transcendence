/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* avatar.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/17 14:56:15 by rruiz           #+#    #+#              */
/* Updated: 2026/10/19 17:19:57 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import {mkdirSync} from 'node:fs'
import {basename, join} from 'node:path'
import config from "../config.js"
import result from './return_result.js'
import {unlink} from 'node:fs/promises'

// Retourne le dossier avatars.
export function getAvatarsDir() {
    mkdirSync(config.avatarsDir, {recursive: true})
    return config.avatarsDir
}

// Check si le contenu du fichier recu contient bien au debut, les magic numbers correspondant a leur extension.
export function getFileExtension(buffer) {
    // JPG: FF D8 FF
    if (buffer.length >= 3 && buffer[0] === 0xFF && buffer[1] === 0xD8 && buffer[2] === 0xFF) {
            return 'jpg'
    }

    // PNG: 89 50 4E 47
    if (buffer.length >= 4 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4E && buffer[3] === 0x47) {
            return 'png'
        }

    // WEBPf:
    // Bytes 0–3: 52 49 46 46 (RIFF).
    // Bytes 4–7: Représente la taille du fichier restante.
    // Bytes 8–11: 57 45 42 50 (WEBP).
    if (buffer.length >= 12 && buffer[0] === 0x52 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x46
        && buffer[8] === 0x57 && buffer[9] === 0x45 && buffer[10] === 0x42 && buffer[11] === 0x50) {
            return 'webp'
        }

    return null 
}

// Supprime un avatar.
export async function removeAvatar(fileName) {
    if (fileName === 'placeholder.png') {
        return result(true, 200, "Nothing to delete.")
    }

    if (fileName === null || fileName === undefined) {
        return result(true, 200, "Nothing to delete.")
    }

    const path = getAvatarsPath(fileName)

    try {
        await unlink(path)
    } catch (e) {
        if (e.code === 'ENOENT') {
            return result(true, 200, "Nothing to delete.")
        }
        return result(false, 500, "Avatar remove failed.")
    }

    return result(true, 200, "Avatar removed.")
}

export function getAvatarsPath(fileName) {
    return join(config.avatarsDir, basename(fileName))
}
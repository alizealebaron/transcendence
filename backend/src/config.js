/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* config.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/03 16:07:04 by rruiz           #+#    #+#              */
/* Updated: 2026/12/16 13:34:00 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import {join, dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import { createHash } from 'node:crypto'

// DATABASE_URL sert aux migrations Prisma, les autres à l'adaptateur MariaDB
// pour joindre la base.
const mandatoryKeys = ["DATABASE_URL", "db_user", "db_password", "db_name"]
const missingKeys = []

const apiKeyEntries = (process.env.API_KEYS || '')
    .split(',')
    .map(entry => entry.trim())
    .filter(Boolean)
    .map(entry => {
        const [key, owner] = entry.split(':')
        const ownerId = Number(owner)
        if (!key || !Number.isInteger(ownerId) || ownerId <= 0) {
            console.error('Invalid API_KEYS entry (expected key:userId): ' + entry)
            process.exit(1)
        }
        const hash = createHash('sha256').update(key).digest('hex')
        return { id: hash.slice(0, 12), hash, ownerId }
    })

if (apiKeyEntries.length === 0) {
    console.error('Missing keys: API_KEYS.')
    process.exit(1)
}

const apiKeys = new Map(apiKeyEntries.map(entry => [entry.hash, entry]))

// Vérification des clés obligatoires du .env.
for (const key of mandatoryKeys) {
    if (!process.env[key] || process.env[key] == ''){
        missingKeys.push(key)
    }
}

// Si une ou plusieurs clés obligatoires sont manquantes,
// un message d'erreur s'affiche et le processus s'arrête.
if (missingKeys.length > 0) {
    const errorMessage = "Missing keys: " + missingKeys.join(', ') + '.'
    console.error(errorMessage)
    process.exit(1)
}

// Récupération du NODE_ENV dans le .env, avec 'development' de base.
const nodeEnv = process.env.NODE_ENV || 'development'

// Port d'écoute du serveur. Attention : c'est le port interne du conteneur.
const port = Number(process.env.PORT) || 3000

// Paramètres de la base de données transmis à l'adaptateur MariaDB.
const db = {
    host: process.env.domain_name || 'localhost',
    port: Number(process.env.db_port) || 3306,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    connectionLimit: 5
}

// Création du dossier de stackage des avatars.
const avatarsDir = join(dirname(fileURLToPath(import.meta.url)), 'public', 'avatars')

// Création d'un objet config.
const config = {nodeEnv, port, db, avatarsDir, apiKeys}


// db est figé à part, car Object.freeze est bizarre.
Object.freeze(db)

// Rend config importable facilement et empêche de pouvoir la modifier.
export default Object.freeze(config)
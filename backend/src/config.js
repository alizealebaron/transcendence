/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* config.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/03 16:07:04 by rruiz           #+#    #+#              */
/* Updated: 2026/10/03 16:41:35 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

const mandatoryKeys = ["DATABASE_URL"]
const missingKeys = []

// Check des clés obligatoires du .env.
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
const port = 3000

// Création d'un objet config.
const config = {nodeEnv, port}

// Rend config importable facilement et empêche de pouvoir la modifier.
export default Object.freeze(config)
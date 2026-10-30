/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* index.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:25:37 by rruiz           #+#    #+#              */
/* Updated: 2026/10/05 09:25:39 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import config from "./config.js"
import buildServer from "./server.js"
import { globalRoom } from "./utils/chat.js"

const server = await buildServer()
const port = config.port

// Tentative de lancement du serveur sur le port de config. Si une erreur
// survient, le message d'erreur est logué en erreur et le processus s'arrête.
try {
    await globalRoom()
    server.listen({ port: port, host: '0.0.0.0' })
} catch (error) {
    server.log.error(error)
    process.exit(1)
}
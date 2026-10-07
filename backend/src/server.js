/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* server.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:25:44 by rruiz           #+#    #+#              */
/* Updated: 2026/10/05 09:25:49 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import Fastify from 'fastify'
import health from './routes/health.js'
import register from './routes/register.js'
import fastifyWebSocket from "@fastify/websocket"
import websocket from "./routes/websocket.js" 

// Création d'une instance de serveur Fastify avec le logger,
// afin d'afficher en console les requêtes reçues et les erreurs.
async function buildServer() {
    const server = Fastify({logger: true})

    // Enregistrement des routes de l'API.
    // La route health est accessible via GET /api/health.
    server.register(health, {prefix: "/api/health"})
    // La route register est accessible via POST /api/register.
    server.register(register, {prefix: "/api/register"})

    // Permet d'associer public/index.html a la racine /
    server.register(import('@fastify/static'), {
        root: new URL('public', import.meta.url).pathname
    });
    server.get('/', async (request, reply) => {
        return reply.sendFile('index.html');
    });

    // ================================================
    //           WebSocket for real time chat
    // ================================================
    await server.register(fastifyWebSocket)
    await server.register(websocket)
    
    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
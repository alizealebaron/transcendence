/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* server.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:25:44 by rruiz           #+#    #+#              */
/* Updated: 2026/10/07 07:36:04 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import Fastify from 'fastify'
import health from './routes/health.js'
import register from './routes/register.js'
import login from './routes/login.js'
import middleware from './utils/middleware.js'
import logout from './routes/logout.js'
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
    // La route login est accessible via POST /api/login.
    server.register(login, {prefix: "/api/login"})

    // Ajoute un champ 'user' à chaque requête, initialisé à null.
    server.decorateRequest('user', null)
    server.register(protectedRoutes)

    // Routes protégées : chaque requête passe d'abord par le middleware
    // d'authentification, qui remplit request.user si le token est valide.
    async function protectedRoutes(server) {
        // Vérifie le token avant chaque requête de ce groupe de routes.
        server.addHook('onRequest', middleware)
        // La route logout est accessible via POST /api/logout.
        server.register(logout, {prefix: "/api/logout"})
    }

    // ================================================
    //           WebSocket for real time chat
    // ================================================
    
    // Permet d'associer public/index.html a la racine /
    server.register(import('@fastify/static'), {
        root: new URL('public', import.meta.url).pathname
    });
    server.get('/', async (request, reply) => {
        return reply.sendFile('index.html');
    });
    
    await server.register(fastifyWebSocket)
    await server.register(websocket)

    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
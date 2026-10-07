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
import test from './routes/test.js'
import logout from './routes/logout.js'

// Création d'une instance de serveur Fastify avec le logger,
// afin d'afficher en console les requêtes reçues et les erreurs.
function buildServer() {
    const server = Fastify({logger: true})

    // Enregistrement des routes de l'API.
    // La route health est accessible via GET /api/health.
    server.register(health, {prefix: "/api/health"})
    // La route register est accessible via POST /api/register.
    server.register(register, {prefix: "/api/register"})
    // La route login est accessible via POST /api/login.
    server.register(login, {prefix: "/api/login"})

    server.decorateRequest('user', null)
    server.register(protectedRoutes)

    async function protectedRoutes(server) {
        server.addHook('onRequest', middleware)
        server.register(logout, {prefix: "/api/logout"})
    }

    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* server.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:25:44 by rruiz           #+#    #+#              */
/* Updated: 2026/10/16 12:17:48 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import Fastify, { fastify } from 'fastify'
import fastifyCookie from '@fastify/cookie'

import health from './routes/health.js'

import register from './routes/authentification/register.js'
import login from './routes/authentification/login.js'
import logout from './routes/authentification/logout.js'

import getAllUsers from './routes/users.js'

import getProfile from './routes/profile/get.js'
import patchProfile from './routes/profile/patch.js'
import putProfile from './routes/profile/put.js'

import sendRequest from './routes/friends/requests/send.js'
import acceptRequest from './routes/friends/requests/accept.js'
import declineRequest from './routes/friends/requests/decline.js'
import getFriendRequests from './routes/friends/requests/list.js'

import deleteFriend from './routes/friends/delete.js'
import getUserFriends from './routes/friends/list.js'

import middleware from './utils/middleware.js'

import fastifyWebSocket from "@fastify/websocket"
import websocket from "./routes/websocket.js"

// Création d'une instance de serveur Fastify avec le logger,
// afin d'afficher en console les requêtes reçues et les erreurs.
async function buildServer() {
    const server = Fastify({logger: true})

    // Enregistrement le plugin @fastify/cookie pour avoir dans le request un .cookies et 
    // permet a reply d'avoir .setCookie() et un .clearCookie().
    await server.register(fastifyCookie)

    // Enregistrement des routes de l'API.
    // La route health est accessible via GET /api/health.
    server.register(health, {prefix: "/api/health"})
    // La route register est accessible via POST /api/register.
    server.register(register, {prefix: "/api/user/create"})
    // La route login est accessible via POST /api/login.
    server.register(login, {prefix: "/api/user/login"})
    //  Route de test pour le front qui renvoie tous les users.
    server.register(getAllUsers, {prefix: "/api/user/users"})

    // Ajoute un champ 'user' à chaque requête, initialisé à null.
    server.decorateRequest('user', null)
    server.register(protectedRoutes)

    // Routes protégées : chaque requête passe d'abord par le middleware
    // d'authentification, qui remplit request.user si le token est valide.
    async function protectedRoutes(server) {
        // Vérifie le token avant chaque requête de ce groupe de routes.
        server.addHook('onRequest', middleware)
        // La route logout est accessible via POST /api/logout.
        server.register(logout, {prefix: "/api/user/logout"})

        // GET /api/profile et GET /api/profile/<id> pour obtenir les infos.
        server.register(getProfile, {prefix: "/api/user/get"})
        // PATCH /api/profile pour modifier son propre profil.
        server.register(patchProfile, {prefix: "/api/user/patch"})
        // PUT /api/profile pour modifier son propre profil.
        server.register(putProfile, {prefix: "/api/user/put"})

        // POST /api/friends/requests/sent/<id> pour envoyer une demande d'ami.
        server.register(sendRequest, {prefix: "/api/friends/requests/create"})
        // POST /api/friends/requests/accept/<id> pour accepter une demande d'ami.
        server.register(acceptRequest, {prefix: "/api/friends/requests/accept"})
        // POST /api/friends/requests/decline/<id> pour decliner une demande d'ami.
        server.register(declineRequest, {prefix: "/api/friends/requests/decline"})
        // GET /api/friends/requests/list pour lister les demandes d'ami.
        server.register(getFriendRequests, {prefix: "/api/friends/requests/list"})
        
        // POST /api/friends/delete/<id> pour supprimer un ami.
        server.register(deleteFriend, {prefix: "/api/friends/delete"})
        // POST /api/friends/list pour avoir sa liste d'ami.
        server.register(getUserFriends, {prefix: "/api/friends/list"})
    }

    // ================================================
    //           WebSocket for real time chat
    // ================================================
    await server.register(fastifyWebSocket)
    await server.register(websocket)

    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
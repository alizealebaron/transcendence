/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* server.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:25:44 by rruiz           #+#    #+#              */
/* Updated: 2026/12/17 10:18:07 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import Fastify, { fastify } from 'fastify'
import fastifyCookie from '@fastify/cookie'
import fastifyStatic from '@fastify/static'
import fastifyMultipart from '@fastify/multipart'
import rateLimit from '@fastify/rate-limit'

import health from './routes/health.js'

import register from './routes/authentification/register.js'
import login from './routes/authentification/login.js'
import logout from './routes/authentification/logout.js'

import getAllUsers from './routes/profile/users.js'

import getProfile from './routes/profile/get.js'
import getPublicProfile from './routes/profile/get_public.js'
import putProfile from './routes/profile/put.js'
import deleteUser from './routes/profile/delete.js'
import getMe from './routes/profile/me.js'

import { getPokemonList } from './routes/pokemon/list.js'

import sendRequest from './routes/friends/requests/send.js'
import acceptRequest from './routes/friends/requests/accept.js'
import declineRequest from './routes/friends/requests/decline.js'
import getFriendRequests from './routes/friends/requests/list.js'

import deleteFriend from './routes/friends/delete.js'
import getUserFriends from './routes/friends/list.js'

import middleware from './utils/middleware.js'
import {getAvatarsDir} from './utils/avatar.js'
import changeAvatarUser from './routes/profile/avatar.js'

import createTeam from './routes/pokemon/team/create.js'
import deleteTeam from './routes/pokemon/team/delete.js'
import getAllTeams from './routes/pokemon/team/list.js'
import getTeam from './routes/pokemon/team/get.js'
import renameTeam from './routes/pokemon/team/rename.js'
import getPokemonInfo from './routes/pokemon/get_info.js'
import getObjectList from './routes/obj_list.js'
import getNatureList from './routes/nat_list.js'

import putPokemons from './routes/pokemon/team/put_pokemon.js'
import replaceTeamRoute from './routes/pokemon/team/replace.js'
import validateTeam from './routes/pokemon/team/validate.js'

import fastifyWebSocket from "@fastify/websocket"
import websocket from "./routes/websocket.js"
import validateDraft from './routes/pokemon/team/validate_draft.js'

import apiKeyHook from './utils/api_keys.js'

// Création d'une instance de serveur Fastify avec le logger,
// afin d'afficher en console les requêtes reçues et les erreurs.
async function buildServer() {
    const server = Fastify({
        logger: true,
        trustProxy: true
    })

    await server.register(rateLimit, {
        global: true,
        max: 100,
        timeWindow: '1 minute',
        hook: 'preHandler',
        keyGenerator: (request) => {
            if (request.apiClient) return `apikey:${request.apiClient.id}`
            return request.user?.user_id ? `user:${request.user.user_id}` : request.ip
        },
        errorResponseBuilder: (request, context) => ({
            isError: true,
            code: 429,
            status: `Too many requests. Retry in ${Math.ceil(context.ttl / 1000)} seconds.`
        })
    })

    // Enregistrement le plugin @fastify/cookie pour avoir dans le request un .cookies et 
    // permet a reply d'avoir .setCookie() et un .clearCookie().
    await server.register(fastifyCookie)

    const avatarsDirectory = getAvatarsDir()
    await server.register(fastifyStatic, {root: avatarsDirectory, prefix: '/api/user/avatar/'})
    await server.register(fastifyMultipart, {limits: {fileSize: 2*1024*1024, files: 1}})

    // Enregistrement des routes de l'API.
    // La route health est accessible via GET /api/health.
    server.register(health, {prefix: "/api/health"})
    // La route register est accessible via POST /api/register.
    server.register(register, {prefix: "/api/user/create"})
    // La route login est accessible via POST /api/login.
    server.register(login, {prefix: "/api/user/login"})
    //  Route de test pour le front qui renvoie tous les users.
    server.register(getAllUsers, {prefix: "/api/user/list"})
    // GET /api/user/get et GET /api/user/get/public/<id|username> pour obtenir les infos.
    server.register(getPublicProfile, {prefix: "/api/user/get/public"})
    // GET /api/pokemon/list pour recup la liste de tous les pokemons dispo.
    server.register(getPokemonList, {prefix: "/api/pokemon/list"})
    // GET /api/pokemon/get/<id> pour recup les infos d'un pokemons.
    server.register(getPokemonInfo, {prefix: "/api/pokemon/get"})
    // GET /api/object/list pour recup la liste de tous les objets dispo.
    server.register(getObjectList, {prefix: "/api/object/list"})
    // GET /api/nature/list pour recup la liste de toutes les natures dispo.
    server.register(getNatureList, {prefix: "/api/nature/list"})
    // GET /api/user/me pour recup si je suis auth ou non.
    server.register(getMe, {prefix: "/api/user/me"})

    // Ajoute un champ 'user' à chaque requête, initialisé à null.
    server.decorateRequest('user', null)

    await server.register(fastifyWebSocket)

    // API publique : même logique métier, mais authentifiée par X-API-Key.
    server.register(async function publicApi(instance) {
        instance.addHook('onRequest', apiKeyHook)

        instance.register(health, {prefix: '/health'})
        instance.register(getAllUsers, {prefix: '/user/list'})
        instance.register(getPublicProfile, {prefix: '/user/get/public'})
        instance.register(getPokemonList, {prefix: '/pokemon/list'})
        instance.register(getPokemonInfo, {prefix: '/pokemon/get'})
        instance.register(getObjectList, {prefix: '/object/list'})
        instance.register(getNatureList, {prefix: '/nature/list'})

        instance.register(createTeam, {prefix: '/teams/create'})
        instance.register(deleteTeam, {prefix: '/teams/delete'})
        instance.register(renameTeam, {prefix: '/teams/rename'})
        instance.register(replaceTeamRoute, {prefix: '/teams'})
    }, {prefix: '/api/public'})

    server.register(protectedRoutes)

    // Routes protégées : chaque requête passe d'abord par le middleware
    // d'authentification, qui remplit request.user si le token est valide.
    async function protectedRoutes(server) {
        // Vérifie le token avant chaque requête de ce groupe de routes.
        server.addHook('onRequest', middleware)
        // La route logout est accessible via POST /api/user/logout.
        server.register(logout, {prefix: "/api/user/logout"})
        // La route delete est accessible via DELETE /api/user/delete
        server.register(deleteUser, {prefix: "/api/user/delete"})

        // GET /api/user/get et GET /api/user/get/<id|username> pour obtenir les infos.
        server.register(getProfile, {prefix: "/api/user/get"})
        // PUT /api/profile/put pour modifier son propre profil.
        server.register(putProfile, {prefix: "/api/user/put"})
        // POST /api/profile/avatar pour modifier son propre avatar.
        server.register(changeAvatarUser, {prefix: "/api/user/avatar"})

        // POST /api/friends/requests/sent/<id> pour envoyer une demande d'ami.
        server.register(sendRequest, {prefix: "/api/friends/requests/create"})
        // POST /api/friends/requests/accept/<id> pour accepter une demande d'ami.
        server.register(acceptRequest, {prefix: "/api/friends/requests/accept"})
        // POST /api/friends/requests/decline/<id> pour decliner une demande d'ami.
        server.register(declineRequest, {prefix: "/api/friends/requests/decline"})
        // GET /api/friends/requests/list pour lister les demandes d'ami.
        server.register(getFriendRequests, {prefix: "/api/friends/requests/list"})
        
        // DELETE /api/friends/delete/<id> pour supprimer un ami.
        server.register(deleteFriend, {prefix: "/api/friends/delete"})
        // POST /api/friends/list pour avoir sa liste d'ami.
        server.register(getUserFriends, {prefix: "/api/friends/list"})

        // GET /api/chat pour le chat en temps réel.
        server.register(websocket, {prefix: '/api/chat'})

        // POST /api/teams/create pour creer une equipe.
        server.register(createTeam, {prefix: '/api/teams/create'})
        // DELETE /api/teams/delete/<id> pour supprimer une equipe.
        server.register(deleteTeam, {prefix: '/api/teams/delete'})
        // GET /api/teams/get pour recuperer toutes les equipes.
        server.register(getAllTeams, {prefix: '/api/teams/list'})
        // GET /api/teams/get/<id> pour recuperer toutes les equipes.
        server.register(getTeam, {prefix: '/api/teams/get'})
        // PATCH /api/teams/rename/<id> pour rename une team.
        server.register(renameTeam, {prefix: '/api/teams/rename'})
        // PUT /api/teams/pokemons/put/<team_id> pour ajouter un ou plusieurs pokemon.s à une team avec son/leur set.
        server.register(putPokemons, {prefix: '/api/teams/pokemons/put'})
        // POST /api/teams/validate/<team_id> pour verifier qu'une equipe est complete et jouable.
        server.register(validateTeam, {prefix: '/api/teams/validate'})
        // POST /api/draft/validate pour verifier qu'une equipe est complete et jouable.
        server.register(validateDraft, {prefix: "/api/draft/validate"})
    }

    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
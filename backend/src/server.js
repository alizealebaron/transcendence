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
import register_msg from './routes/chat.js'
import fastifyWebSocket from "@fastify/websocket"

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

    // TEMPORAIRE: Stock des connexions actuelles
    const connections = new Set();

    function broadcast(message, sender = null) {
        connections.forEach(connection => {
            if (connection !== sender && connection.readyState === connection.OPEN) {
                try {
                    connection.send(message);
                } catch (error) {
                    console.error('Broadcast error:', error);
                }
            }
        });
    }

    await server.register(async function (server) {
        server.get('/chat', {websocket: true}, (socket, req) => {
            const clientIP = req.socket.remoteAddress;
            console.log(`Client connected from ${clientIP}`);
            socket.username = "user"

            // Add to connection pool
            connections.add(socket);
            console.log(`Total connections: ${connections.size}`);

            // Welcome message with connection count
            socket.send(`Welcome! ${connections.size} clients connected.`);

            // Notify other clients
            broadcast(`New user joined. ${connections.size} total users.`, socket);

            // listener, les packet doivent etre envoyes sous JSON de cette forme:
            // { type: 'TYPE_NAME', data: content, data2: other_content, ...}
            socket.on('message', async (message) => {
                try {
                    const packet = JSON.parse(message.toString());

                    if (packet.type === 'SET_USERNAME') {
                        socket.username = packet.data;
                        console.log(`Le client a defini son pseudo: ${socket.username}`)
                    }

                    else if (packet.type === 'CHAT_MESSAGE') {
                        const d = new Date();
                        let day = `${d.getHours() + d.getTimezoneOffset()}:${d.getMinutes()}`
                        // await register_msg(packet.data, 0, 0, d)
                        
                        socket.send(`${day} - You: ${packet.data}`);
                        
                        // Send to other users
                        broadcast(`${socket.username || 'user'}: ${packet.data}`, socket);
                    }
                } catch (error) {
                    console.error(`Error processing message:`, error);
                }
            });

            // listener des erreurs du WebSocket
            socket.on('error', (error) => {
                console.error(`WebSocket error for ${clientIP}:`, error);
            });

            // A la fermeture de la page on previent que le user a deco
            socket.on('close', (code, reason) => {
                server.log.info('Client deconnecte')
                connections.delete(socket);
                console.log(`Client ${clientIP} disconnected - Code: ${code}`);
                console.log(`Remaining connections: ${connections.size} total users.`);
            
                broadcast(`${socket.username} left. ${connections.size} total users.`);
            })
        })
    })
    // ================================================

    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
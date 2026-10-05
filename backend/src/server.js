import Fastify from 'fastify'
import fastifyWebSocket from "@fastify/websocket"
import config from './config.js'

const server = Fastify({ logger: true })

await server.register(import('@fastify/static'), {
    root: new URL('public', import.meta.url).pathname
});

server.get('/', async (request, reply) => {
    return reply.sendFile('index.html');
});

// ================================================
//           WebSocket for real time chat
// ================================================
await server.register(fastifyWebSocket)

const connections = new Set();

//Communication between users
function broadcast(message, sender = null) {
    // If sender is set, sender wont see the message
    connections.forEach(connection => {
        if (connection !== sender && connection.readyState === connection.OPEN) {
            try {
                connection.send(message);
            } catch (error) {
                console.error('Broadcast error:', error);
                connections.delete(connection);
            }
        }
    });
}

server.register(async function (server) {
    server.get('/chat', {websocket: true}, (socket, req) => {
        const clientIP = req.socket.remoteAddress;
        console.log('Client connected from ${clientIP');
        var username = "user"

        // Add to connection pool
        connections.add(socket);
        console.log(`Total connections: ${connections.size}`);

        // Welcome message with connection count
        socket.send(`Welcome! ${connections.size} clients connected.`);

        // Notify other clients
        broadcast(`New user joined. ${connections.size} total users.`, socket);

        socket.on('message', message => {
            try {
                const packet = JSON.parse(message.toString());

                if (packet.type === 'SET_USERNAME') {
                    socket.username = packet.data;
                    fastify.log.info(`Le client a defini son pseudo: ${socket.username}`)
                }

                else if (packet.type === 'CHAT_MESSAGE') {
                    socket.send(`You: ${packet.data}`);
                
                    // Send to other users
                    broadcast(`${socket.username || 'user'}: ${packet.data}`, socket);
                }
            } catch (error) {
                console.error(`Error processing message:`, error);
            }
        });

        socket.on('username', new_name => {
            try {
                username = new_name
            } catch (error) {
                console.error(`Error processing message:`, error);
            }
        });

        socket.on('error', (error) => {
            console.error(`WebSocket error for ${clientIP}:`, error);
        });

        socket.on('close', (code, reason) => {
            server.log.info('Client deconnecte')
            connections.delete(socket);
            console.log(`Client ${clientIP} disconnected - Code: ${code}`);
            console.log(`Remaining connections: ${connections.size} total users.`);
        
            broadcast(`${clientIP} left. ${connections.size} total users.`);
        })
    })
})
// ================================================

server.get('/health', async () => {
    const response = { status: 'ok' }
    return response
})

const port = config.port

try {
    await server.listen({ port: port, host: '0.0.0.0' })
} catch (error) {
    server.log.error(error)
    process.exit(1)
}
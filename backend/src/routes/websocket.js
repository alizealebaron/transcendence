import prisma from "../lib/prisma.js"
import register_msg from './chat.js'
import { addSocket, removeSocket, getSockets, isOnline, getOnlineUsers, getConnectionCount } from "../utils/connections.js";

// Renvoie l'id de la room general et la creer si elle n'existe pas
async function get_or_create_general_room() {
    try {
        let room = await prisma.chat_room.findFirst({
            where: { room_status: "general" },
        });
        if (!room) {
            room = await prisma.chat_room.create({
                data: { room_status: "general" },
            });
            console.log("New general room created successfully!", room)
        }
        return room.room_id;
    } catch (error) {
        console.error('Error getting general room:', error);
        return null;
    }
}

// Creer une nouvelle chat room dans la db
async function create_room() {
    try {
        const chat_room = await prisma.chat_room.create({
                            data: {
                                room_status: "active",
                            },
                        });
        console.log("Created chat room:", chat_room);
        return chat_room.room_id;
    } catch (error) {
        console.error('Error inserting data in DB:', error);
    }
}

// Communication avec tous les user connectes
function broadcast(message, sender = null) {
    const onlineUsers = getOnlineUsers();
    for (const userId of onlineUsers) {
        const sockets = getSockets(userId);
        for (const s of sockets) {
            if (s !== sender && s.readyState === s.OPEN) {
                try {
                    s.send(message);
                } catch (error) {
                    console.error('Broadcast error:', error);
                }
            }
        }
    }
}

async function websocket(server) {
    const room_id = await get_or_create_general_room();

    console.log(Object.keys(prisma).filter(k => !k.startsWith('$') && !k.startsWith('_')))
    server.get('/', {websocket: true}, async (socket, req) => {
        const userId = req.user.user_id;
        const userName = req.user.user_name;

        socket.room_id = room_id;
        socket.user_id = userId;
        socket.username = userName;

        const clientIP = req.socket.remoteAddress;
        console.log(`Client connected from ${clientIP}`);

        // Add to connection pool
        const connected = addSocket(userId, socket);
        console.log(`Total connections: ${getConnectionCount()}`);

        // Welcome message with connection count
        socket.send(`Welcome! ${getConnectionCount()} clients connected.`);

        // Notify other clients
        if (connected) {
            broadcast(`New user joined. ${getConnectionCount()} total users.`, socket);
        }

        // listener, les packet doivent etre envoyes sous JSON de cette forme:
        // { type: 'TYPE_NAME', data: content, data2: other_content, ...}
        socket.on('message', async (message) => {
            try {
                const packet = JSON.parse(message.toString());

                if (packet.type === 'CHAT_MESSAGE') {
                    const d = new Date();
                    let day = `${ d.getHours() + 2}:${d.getMinutes()}`
                    await register_msg(packet.data, socket.room_id, socket.user_id, d)
                    
                    socket.send(`${day} - You: ${packet.data}`);
                    
                    // Send to other users
                    broadcast(`${day} - ${socket.username || 'user'}: ${packet.data}`, socket);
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
            const disconnected = removeSocket(socket);
            if (disconnected) {
                server.log.info('Client deconnecte')

                console.log(`Client ${clientIP} disconnected - Code: ${code}`);
                console.log(`Remaining connections: ${getConnectionCount()} total users.`);
                
                broadcast(`${socket.username} left. ${getConnectionCount()} total users.`);
            }
        })
    })
}

export default websocket
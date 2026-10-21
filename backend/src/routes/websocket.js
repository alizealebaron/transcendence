import prisma from "../lib/prisma.js"
import register_msg from './chat.js'

// TEMPORAIRE stock des connexions actuelles
const connections = new Map();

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


async function websocket(server) {
    const room_id = await get_or_create_general_room();

    console.log(Object.keys(prisma).filter(k => !k.startsWith('$') && !k.startsWith('_')))
    server.get('/', {websocket: true}, async (socket, req) => {
        const user_id = req.user.user_id
        const user_name = req.user.user_name

        socket.room_id = room_id;
        socket.user_id = user_id
        socket.username =user_name

        const clientIP = req.socket.remoteAddress;
        console.log(`Client connected from ${clientIP}`);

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
            server.log.info('Client deconnecte')
            connections.delete(socket);
            console.log(`Client ${clientIP} disconnected - Code: ${code}`);
            console.log(`Remaining connections: ${connections.size} total users.`);
        
            broadcast(`${socket.username} left. ${connections.size} total users.`);
        })
    })
}

export default websocket
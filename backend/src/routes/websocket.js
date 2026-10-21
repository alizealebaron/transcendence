import prisma from "../lib/prisma.js"
import register_msg from './chat.js'

// TEMPORAIRE stock des connexions actuelles
const connections = new Set();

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


// TEMPORAIRE renvoie le user_id du user par defaut ou le creer pour les tests
async function get_or_create_test_user() {
    try {
        let user = await prisma.user_showdown.findFirst({
            where: { user_name: "user" },
        });
        if (!user) {
            user = await prisma.user_showdown.create({
                data: {
                    user_name: "user",
                    user_email: "user@test.local",
                    user_password: "test",
                    user_role: "USER",
                    user_win: 0,
                    user_loose: 0,
                    user_elo: 100,
                    user_language: "FRENCH",
                    user_avatar: "default.png",
                },
            });
        }
        return user.user_id;
    } catch (error) {
        console.error('Error getting test user:', error);
        return null;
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


async function get_send_historic(socket, room_id) {
    // Get chat historic from room_id
    let messages;

    try {
        messages = await prisma.messages.findMany({
            where: { room_id: room_id },
            orderBy: { created_at: 'asc' },
            include: { user: { select: { user_name: true } } },
        });
        console.log(`historic: room_id=${room_id}, ${messages.length} messages`)
    } catch (error) {
        console.error('Error getting chat historic:', error);
        return null
    }

    // Send msg one by one to client Web Socket
    try {
        for (const message of messages) {
            const day = message.created_at.toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit',
                timeZone: 'Europe/Paris',
            });
            socket.send(`${day} - ${message.user.user_name}: ${message.content}`);
        };
    } catch (error) {
        console.error('Error sending chat historic to socket:', error);
        return null
    }
}


async function websocket(server) {

    const room_id = await get_or_create_general_room();
    const user_id = await get_or_create_test_user();
    console.log(Object.keys(prisma).filter(k => !k.startsWith('$') && !k.startsWith('_')))
    server.get('/chat', {websocket: true}, async (socket, req) => {
        socket.room_id = room_id;
        socket.user_id = user_id;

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

        // Message historic
        await get_send_historic(socket, socket.room_id);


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
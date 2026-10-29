import { addSocket, removeSocket, getSockets, getOnlineUsers, getUserCount } from "../utils/connections.js"

const HEARTBEAT_INTERVAL = 30000 // 30 s

// Heartbeat : detecte les clients deconnectes sans evenement 'close'.
// Toutes les 30 s, chaque client encore vivant repond 'pong' et reste isAlive = true.
// S'il n'a pas repondu au ping precedent, on le coupe avec terminate().
// La fermeture declenche ensuite 'close' -> removeSocket() nettoie la Map des connexions.

function sendPacket(socket, packet) {
    if (socket.readyState !== socket.OPEN) {
        return
    }

    try {
        socket.send(JSON.stringify(packet))
    } catch (e) {
        console.error('Error while sending packet: ', e)
    }
}

function sendToUser(userId, packet) {
    const sockets = getSockets(userId)
    for (const socket of sockets) {
        sendPacket(socket, packet)
    }
}

function sendToUsers(userIds, packet) {
    for (const userId of userIds) {
        sendToUser(userId, packet)
    }
}

// Envoie un message a tous les utilisateurs connectes, sauf au socket expediteur.
function broadcast(message, sender = null) {
    const onlineUsers = getOnlineUsers()
    for (const userId of onlineUsers) {
        const sockets = getSockets(userId)
        for (const socket of sockets) {
            if (socket !== sender && socket.readyState === socket.OPEN) {
                try {
                    socket.send(message)
                } catch (e) {
                    console.error('Error during broadcast: ', e)
                }
            }
        }
    }
}

// Heartbeat : ping chaque client. Si un client n'a pas repondu au ping precedent, on le coupe.
function checkConnections(server) {
    for (const client of server.websocketServer.clients) {
        if (client.isAlive === false) {
            client.terminate()
            continue
        }
        client.isAlive = false
        client.ping()
    }
}

// Route WebSocket du chat (GET /api/chat, prefixe defini dans server.js).
async function websocket(server) {
    // Lance le heartbeat et l'arrete quand le serveur se ferme.
    const heartbeat = setInterval(() => checkConnections(server), HEARTBEAT_INTERVAL)
    server.addHook('onClose', async () => {
        clearInterval(heartbeat)
    })

    server.get('/', {websocket: true}, (socket, req) => {
        // Infos de l'utilisateur, remplies par le middleware d'authentification.
        const userId = req.user.user_id
        const userName = req.user.user_name

        socket.user_id = userId
        socket.username = userName
        socket.isAlive = true

        const clientIP = req.socket.remoteAddress
        console.log(`Client connected from ${clientIP} (user ${userName})`)

        // Ajoute le socket aux connexions. true = premiere connexion de cet utilisateur.
        const firstSocket = addSocket(userId, socket)

        socket.send(`Welcome! ${getUserCount()} users online.`)

        // Previent les autres seulement quand l'utilisateur passe en ligne.
        if (firstSocket) {
            broadcast(`${userName} joined. ${getUserCount()} users online.`, socket)
        }

        // Reponse au ping du heartbeat : le client est toujours vivant.
        socket.on('pong', () => {
            socket.isAlive = true
        })

        // Paquets recus sous la forme { type: 'TYPE', data: ..., ... }.
        socket.on('message', (message) => {
            try {
                const packet = JSON.parse(message.toString())
                console.log(`Packet ${packet.type} from ${userName}`)
            } catch (error) {
                console.error('Error processing message:', error)
            }
        })

        socket.on('error', (error) => {
            console.error(`WebSocket error for ${clientIP}:`, error)
        })

        // A la fermeture : retire le socket et previent les autres si l'utilisateur est hors ligne.
        socket.on('close', () => {
            const disconnected = removeSocket(userId, socket)
            if (disconnected) {
                broadcast(`${userName} left. ${getUserCount()} users online.`)
            }
        })
    })
}

export default websocket
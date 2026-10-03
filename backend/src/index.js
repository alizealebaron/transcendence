import config from "./config.js"
import buildServer from "./server.js"

const server = buildServer()
const port = config.port

// Tentative de lancement du serveur sur le port de config. Si une erreur
// survient, le message d'erreur est logué en erreur et le processus s'arrête.
try {
    server.listen({ port: port, host: '0.0.0.0' })
} catch (error) {
    server.log.error(error)
    process.exit(1)
}
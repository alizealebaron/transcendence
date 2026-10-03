import Fastify from 'fastify'
import health from './routes/health.js'

// Création d'une instance de serveur Fastify avec le logger,
// afin d'afficher en console les requêtes reçues et les erreurs.
function buildServer() {
    const server = Fastify({logger: true})

    // Enregistrement des routes de l'API.
    // La route health est accessible via GET /api/health.
    server.register(health, {prefix: "/api/health"})

    return server
}

// Rend la fonction buildServer importable facilement.
export default buildServer
import Fastify from 'fastify'
import config from './config.js'

const server = Fastify({ logger: true })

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
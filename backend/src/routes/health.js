async function health(server) {
    server.get('/', async function () {
        // Récupération d'infos de base.
        const uptime = process.uptime()
        const status = "ok"
        const timestamp  = new Date().toISOString()

        const response = {
            status: status,
            uptime: uptime,
            timestamp: timestamp
        }

        return response
    })
}

export default health
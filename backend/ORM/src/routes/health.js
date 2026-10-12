/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* health.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:25:53 by rruiz           #+#    #+#              */
/* Updated: 2026/10/05 09:25:56 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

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
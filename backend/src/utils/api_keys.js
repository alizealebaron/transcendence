/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* api_keys.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/16 10:14:21 by rruiz           #+#    #+#              */
/* Updated: 2026/12/16 13:22:57 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { createHash, timingSafeEqual } from 'node:crypto'
import config from '../config.js'

export function getApiClient(rawKey) {
    if (typeof rawKey !== 'string' || rawKey.length === 0) return null

    const hash = createHash('sha256').update(rawKey).digest('hex')
    const client = config.apiKeys.get(hash)
    if (!client) return null

    const a = Buffer.from(hash)
    const b = Buffer.from(client.hash)
    return a.length === b.length && timingSafeEqual(a, b) ? client : null
}

export default async function apiKeyHook(request, reply) {
    const client = getApiClient(request.headers['x-api-key'])
    if (!client) {
        return reply.code(401).send({
            isError: true,
            code: 401,
            status: 'Missing or invalid API key.'
        })
    }

    request.apiClient = { id: client.id }
    request.user = { user_id: client.ownerId, user_name: 'api-client' }
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* matching.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/11 09:50:18 by rruiz           #+#    #+#              */
/* Updated: 2026/12/11 10:48:54 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

export const BASE_WINDOW = 100
export const WINDOW_GROWTH = 50
export const GROWTH_STEP_MS = 1000
export const MAX_WINDOW = 1000

export function getWindow(entry, now) {
    const waitedMs = Math.max(0, now - entry.joinedAt)
    const steps = Math.floor(waitedMs / GROWTH_STEP_MS)
    const grown = BASE_WINDOW + steps * WINDOW_GROWTH

    return Math.min(grown, MAX_WINDOW)
}

function findBestOpponent(sorted, index, taken, now) {
    const entry = sorted[index]
    const entryWindow = getWindow(entry, now)

    let best = null
    let bestGap = Infinity

    for (let i = index + 1; i < sorted.length; i++) {
        const candidate = sorted[i]
        if (taken.has(candidate.userId)) {
            continue
        }

        const gap = Math.abs(entry.elo - candidate.elo)
        const candidateWindow = getWindow(candidate, now)
        const limit = Math.min(entryWindow, candidateWindow)

        if (gap > limit) continue

        if (gap < bestGap) {
            best = candidate
            bestGap = gap
        }
    }
    return best
}

export function findMatches(entries, now = Date.now()) {
    const sorted = [...entries].sort((a, b) => a.joinedAt - b.joinedAt)
    const taken = new Set()
    const pairs = []

    for (const [index, entry] of sorted.entries()) {
        if (taken.has(entry.userId)) {
            continue
        }

        const opponent = findBestOpponent(sorted, index, taken, now)
        if (opponent === null) {
            continue
        }

        taken.add(entry.userId)
        taken.add(opponent.userId)
        pairs.push([entry, opponent])
    }

    return pairs
}

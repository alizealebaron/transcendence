/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* elo.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/11 10:48:49 by rruiz           #+#    #+#              */
/* Updated: 2026/12/11 10:56:24 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

const K = 20

export function calculateEloDelta(winnerElo, loserElo, k = K) {
    const eloGain = 1 / (1 + 10 ** ((loserElo - winnerElo) / 400))
    const delta = Math.round(k * (1 - eloGain))

    return Math.max(0, delta)
}

export async function applyRankedResult(tx, winnerId, loserId) {
    const winner = await tx.user_showdown.findUnique({
        where: {
            user_id: winnerId
        },
        select: {
            user_elo: true
        }
    })

    const loser = await tx.user_showdown.findUnique({
        where: {
            user_id: loserId
        },
        select: {
            user_elo: true
        }
    })

    if (winner === null || loser === null) {
        return
    }

    const delta = calculateEloDelta(winner.user_elo, loser.user_elo)
    const loserElo = Math.min(delta, loser.user_elo)

    await tx.user_showdown.update({
        where: {
            user_id: winnerId
        },
        data: {
            user_win: {
                increment: 1
            },
            user_elo: {
                increment: delta
            }
        }
    })

    await tx.user_showdown.update({
        where: {
            user_id: loserId
        },
        data: {
            user_loose: {
                increment: 1
            },
            user_elo: {
                decrement: loserElo
            }
        }
    })
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* stats.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/20 15:53:57 by rruiz           #+#    #+#              */
/* Updated: 2026/11/20 18:14:56 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

export const LEVEL = 50

const NATURE_STATS = {
	attack: 'atk',
	defense: 'def',
	'special-attack': 'spatk',
	'special-defense': 'spdef',
	speed: 'speed'
}

export function calculateHp(baseStat, evStat) {
    // Shedinja.
    if (baseStat === 1) {
        return 1
    }
    return Math.floor(baseStat + 75 + evStat)
}

export function calculateStat(baseStat, evStat, natureMultiplier = 1) {
    return Math.floor((baseStat + 20 + evStat) * natureMultiplier)
}

export function getNatureMultiplier(statKey, natUp, natDown) {
    if (!natUp && !natDown) {
        return 1
    }

    if (NATURE_STATS[natUp] === statKey) {
        return 1.1
    }

    if (NATURE_STATS[natDown] === statKey) {
        return 0.9
    }

    return 1
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* stats.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/20 15:53:57 by rruiz           #+#    #+#              */
/* Updated: 2026/11/24 17:07:49 by rruiz           ###   ########.fr       */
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

// Calcule exclusivement les hp parce que la formule est pas la meme que pour les autres stats.
export function calculateHp(baseStat, evStat) {
    // Shedinja.
    if (baseStat === 1) {
        return 1
    }
    return Math.floor(baseStat + 75 + evStat)
}

// Calcule de toutes les stats hors hp.
export function calculateStat(baseStat, evStat, natureMultiplier = 1) {
    return Math.floor((baseStat + 20 + evStat) * natureMultiplier)
}

// Retourne le multiplicateur de la nature (0.9, 1, 1.1).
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

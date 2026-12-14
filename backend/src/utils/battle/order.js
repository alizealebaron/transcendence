/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* order.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/21 12:22:31 by rruiz           #+#    #+#              */
/* Updated: 2026/12/12 16:24:38 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { AILMENT } from "./constant.js"

export function orderActions(actions, rng = Math.random) {
    const keyed = actions.map((action, index) => ({
        action,
        index,
        tiebreak: rng()
    }))

    keyed.sort((a, b) => {
        const switchA = a.action.actionType === 'switch' ? 1 : 0
        const switchB = b.action.actionType === 'switch' ? 1 : 0
        if (switchA !== switchB) {
            return switchB - switchA
        }

        const priorityA = a.action.move?.priority ?? 0
		const priorityB = b.action.move?.priority ?? 0
		if (priorityA !== priorityB) {
            return priorityB - priorityA
        }

		const speedA = getActiveSpeed(a.action.pokemon)
		const speedB = getActiveSpeed(b.action.pokemon)
		if (speedA !== speedB) {
            return speedB - speedA
        }

		if (a.tiebreak !== b.tiebreak) {
            return a.tiebreak - b.tiebreak
        }

		return a.index - b.index
	})

	return keyed.map(({ action }) => action)
}

function getActiveSpeed(pokemon) {
    if (pokemon.status === AILMENT.paralysis) {
        return Math.floor(pokemon.stats.speed / 2)
    }
    return pokemon.stats.speed
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* order.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/21 12:22:31 by rruiz           #+#    #+#              */
/* Updated: 2026/11/21 12:57:53 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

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

		const speedA = a.action.pokemon.stats.speed
		const speedB = b.action.pokemon.stats.speed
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
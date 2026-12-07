/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useBattleView.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:12:05 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:12:06 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useMemo } from 'react';
import { useBattle } from './BattleProvider';
import { adaptBattleView } from '../../adapters/battleAdapter';

/* +---------------------------------------------------------------------+ */
/* |                                Hook                                 | */
/* +---------------------------------------------------------------------+ */

// La vue du combat au format de tes components (null s'il n'y a pas de combat).
// Recalculée seulement quand le serveur envoie une nouvelle vue.
export function useBattleView()
{
	const { view } = useBattle();
	return useMemo(() => adaptBattleView(view), [view]);
}

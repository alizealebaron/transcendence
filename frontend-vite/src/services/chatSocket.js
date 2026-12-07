/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chatSocket.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:40:06 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 16:08:01 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { appSocket } from './appSocket';

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

// Même API qu'avant (send / subscribe / request), mais on renvoie maintenant le socket partagé
// avec les battles au lieu d'en créer un nouveau à chaque adapter.
export function createChatSocket()
{
	return appSocket;
}

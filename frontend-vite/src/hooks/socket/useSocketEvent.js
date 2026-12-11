/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useSocketEvent.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:12:11 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:12:12 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useEffect, useRef } from 'react';

/* +---------------------------------------------------------------------+ */
/* |                                Hook                                 | */
/* +---------------------------------------------------------------------+ */

// Réagir à un ou plusieurs types de paquets depuis N'IMPORTE quel component, pour les effets de bord
// (snackbar, redirection...). Générique : marche avec battleSocket, un socket de chat, etc.
//
//   useSocketEvent(battleSocket, 'CHALLENGE_DECLINED', () => toast('Refusé !'));
//   useSocketEvent(battleSocket, ['BATTLE_ERROR', 'CHALLENGE_EXPIRED'], (packet) => ...);
export function useSocketEvent(socket, types, handler)
{
	// On garde le dernier handler dans une ref : pas besoin de se ré-abonner à chaque rendu
	const handlerRef = useRef(handler);
	useEffect(() => { handlerRef.current = handler; });

	// Clé stable : un tableau recréé à chaque rendu ne doit pas relancer l'effet
	const key = [].concat(types).join('|');

	useEffect(() => {
		const wanted = new Set(key.split('|'));
		return socket.subscribe((packet) => {
			if (wanted.has(packet.type)) handlerRef.current(packet);
		});
	}, [socket, key]);
}

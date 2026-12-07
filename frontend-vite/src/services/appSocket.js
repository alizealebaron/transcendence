/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* appSocket.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:08:57 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:08:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { createSocket, getWsUrl } from './socket/createSocket';

/* +---------------------------------------------------------------------+ */
/* |                               Socket                                | */
/* +---------------------------------------------------------------------+ */

// LE websocket de l'application : /api/chat porte à la fois le chat et les battles.
// Une seule instance, donc une seule connexion par utilisateur, partagée par tous les modules.
// Il reste ouvert tant qu'au moins un module est abonné (chat ouvert OU BattleProvider monté).
export const appSocket = createSocket(getWsUrl('chat'), { label: 'Serveur' });

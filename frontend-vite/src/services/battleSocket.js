/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battleSocket.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:10:53 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:10:54 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                               Socket                                | */
/* +---------------------------------------------------------------------+ */

// Les battles passent par le même websocket que le chat (/api/chat).
// Cet alias garde le code battle lisible et permettra de séparer les sockets si le backend change.
export { appSocket as battleSocket } from './appSocket';

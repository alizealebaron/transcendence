/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* avatarService.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 12:13:50 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 12:17:31 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Normalement le truc devrait être assez modulaire pour supporter un changement de nom
const AVATAR_BASE = `https://${location.host}/api/user/avatar/`;

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

// En soit c'est un petit fichier mais apparemment c'est mieux de faire comme ça pour centraliser la récupération d'avatar
export const getAvatarUrl = (file) => (file ? `${AVATAR_BASE}${file}` : undefined);
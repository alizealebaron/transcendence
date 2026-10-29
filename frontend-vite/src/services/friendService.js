/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* friendService.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/28 16:17:21 by alebaron        #+#    #+#              */
/* Updated: 2026/10/28 16:23:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { api } from "../adapters/api";

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

const resource = "friends";

// === Requêtes ===
export const getRequests = (signal) => api.get(`${resource}/requests/list`, { signal });
export const sendRequest = (id) => api.post(`${resource}/requests/create/${id}`);
export const acceptRequest = (id) => api.post(`${resource}/requests/accept/${id}`);
export const declineRequest = (id) => api.post(`${resource}/requests/decline/${id}`);

// === Amis ===
export const getFriends = (signal) => api.get(`${resource}/list`, { signal });
export const deleteFriend = (id) => api.post(`${resource}/delete/${id}`);
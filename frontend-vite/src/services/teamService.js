/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* teamService.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/10 12:35:11 by alebaron        #+#    #+#              */
/* Updated: 2026/11/17 05:44:13 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { api } from "../adapters/api";

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

const resource = "teams";

// === Queries ===
export const getMyTeam = (signal) => api.get(`${resource}/list`, { signal });
export const getATeam = (id, signal) => api.get(`${resource}/get/${id}`, { signal });

// === Mutation ===
export const createTeam = (data) => api.post(`${resource}/create`, data);
export const deleteTeam = (id) => api.delete(`${resource}/delete/${id}`);

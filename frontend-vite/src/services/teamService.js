/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* teamService.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/10 12:35:11 by alebaron        #+#    #+#              */
/* Updated: 2026/11/10 13:14:15 by alebaron        ###   ########.fr       */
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

// === Mutation ===
export const createTeam = (data) => api.post(`${resource}/create`, data);
export const deleteTeam = (id) => api.delete(`${resource}/delete/${id}`);

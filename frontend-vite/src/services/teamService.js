/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* teamService.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/10 12:35:11 by alebaron        #+#    #+#              */
/* Updated: 2026/11/27 16:56:18 by alebaron        ###   ########.fr       */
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
export const getMyTeam =     (signal) => api.get(`${resource}/list`     , { signal });
export const getATeam  = (id, signal) => api.get(`${resource}/get/${id}`, { signal });

// === Mutation ===
export const createTeam     =     (data) => api.post   (`${resource}/create`            , data);
export const modifyTeam     = (id, data) => api.put    (`${resource}/pokemons/put/${id}`, data);
export const modifyTeamName = (id, data) => api.patch  (`${resource}/rename/${id}`      , data);
export const deleteTeam     = (id)       => api.delete (`${resource}/delete/${id}`            );

// C'est le vilain petit canard, il utilise pas la même ressource que les autres
export const validateTeam   =     (data) => api.post   (`draft/validate`               , data);

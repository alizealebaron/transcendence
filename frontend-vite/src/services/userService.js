/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* userService.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 11:27:57 by alebaron        #+#    #+#              */
/* Updated: 2026/10/15 17:26:14 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { api } from "../adapters/api";

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

const resource = "user";

export const getUsers = (signal) => api.get(`${resource }/users`, { signal });
export const getUser = (id, signal) => api.get(`${resource}/get/${id}`, { signal });
export const getMe = (signal) => api.get(`${resource}/get`, { signal });
export const createUser = (data) => api.post(`${resource}/create`, data);

// export const updateUser = (id, data) => api.put(`${resource}/${id}`, data);
// export const deleteUser = (id) => api.delete(`${resource}/${id}`);
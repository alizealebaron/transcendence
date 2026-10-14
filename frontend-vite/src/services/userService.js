/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* userService.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 11:27:57 by alebaron        #+#    #+#              */
/* Updated: 2026/10/14 14:27:33 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { api } from "../adapters/api";

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

// const resource = "users";
const resource = "register";

// export const getUsers = (signal) => api.get(resource, { signal });
// export const getUser = (id, signal) => api.get(`${resource}/${id}`, { signal });

export const createUser = (data) => api.post(resource, data);
// export const updateUser = (id, data) => api.put(`${resource}/${id}`, data);
// export const deleteUser = (id) => api.delete(`${resource}/${id}`);
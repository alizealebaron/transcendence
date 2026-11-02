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

// Accesseurs
export const getUsers = (signal) => api.get(`${resource }/list`, { signal });
export const getUser = (id, signal) => api.get(`${resource}/get/${id}`, { signal });
export const getMe = (signal) => api.get(`${resource}/get`, { signal });

// Modification
export const createUser = (data) => api.post(`${resource}/create`, data);
export const updateUser = (data) => api.put(`${resource}/put`, data);
export const deleteUser = () => api.delete(`${resource}/delete`);

// Gestion de l'avatar
export const uploadAvatar = (file) => {
	const formData = new FormData();
	formData.append("avatar", file);
	return api.post(`${resource}/avatar`, formData);
};
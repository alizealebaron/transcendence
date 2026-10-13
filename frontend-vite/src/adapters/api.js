/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* backend_api.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 10:12:07 by alebaron        #+#    #+#              */
/* Updated: 2026/10/13 10:19:27 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

const basePath = "https://ft_showdown.42.localhost/api";

const api = 
{
	get: (endpoint) => fetch(`${basePath}/${endpoint}`),

	post: (endpoint, body) =>
	fetch(`${basePath}/${endpoint}`, {
	  method: "POST",
	  body: body && JSON.stringify(body),
	}),

	put: (endpoint, body) =>
	fetch(`${basePath}/${endpoint}`, {
	  method: "PUT",
	  body: body && JSON.stringify(body),
	}),

	delete: (endpoint) =>
	fetch(`${basePath}/${endpoint}`, {
	  method: "DELETE",
	}),
};

export { api };
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* api.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 10:12:07 by alebaron        #+#    #+#              */
/* Updated: 2026/10/15 17:18:22 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Cherche l'url dans le .env s'il existe et en définit une par défaut sinon
const BASE_URL = import.meta.env.VITE_API_URL ?? "https://ft_showdown.42.localhost/api";

/* +---------------------------------------------------------------------+ */
/* |                           Classe d'erreur                           | */
/* +---------------------------------------------------------------------+ */

export class ApiError extends Error 
{
	constructor(status, message, data) 
	{
		super(message);
		this.name = "ApiError";
		this.status = status;
		this.data = data;
	}
}

/* +---------------------------------------------------------------------+ */
/* |                      Route par défaut de l'api                      | */
/* +---------------------------------------------------------------------+ */

async function request(method, endpoint, { body, params, signal } = {}) 
{
	const query = params ? `?${new URLSearchParams(params)}` : "";

	const response = await fetch(`${BASE_URL}/${endpoint}${query}`, {
		method,
		headers: body !== undefined ? { "Content-Type": "application/json" } : {},
		// Le navigateur envoie automatiquement le cookie HttpOnly à l'API.
		credentials: "include",
		body: body !== undefined ? JSON.stringify(body) : undefined,
		signal,
	});

	const data = response.status === 204 ? null : await response.json().catch(() => null);

	if (!response.ok) 
	{
		throw new ApiError(response.status, data?.message ?? response.statusText, data);
	}

	return data;
}

export const api = {
	get: (endpoint, opts) => request("GET", endpoint, opts),
	post: (endpoint, body, opts) => request("POST", endpoint, { ...opts, body }),
	put: (endpoint, body, opts) => request("PUT", endpoint, { ...opts, body }),
	delete: (endpoint, opts) => request("DELETE", endpoint, opts),
};
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* api.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 10:12:07 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 16:30:36 by alebaron        ###   ########.fr       */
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

	// Permet de détecter si fichier il y a a passer
	const isFormData = body instanceof FormData;

	const response = await fetch(`${BASE_URL}/${endpoint}${query}`, {
		method,
		// FormData : pas de Content-Type, le navigateur ajoute le boundary
		headers: body !== undefined && !isFormData ? { "Content-Type": "application/json" } : {},
		credentials: "include",
		// Double ternaire pour vérifier ce que j'envoie au serveur entre json à parser ou fichier
		body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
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
	patch: (endpoint, body, opts) => request("PATCH", endpoint, { ...opts, body }),
	delete: (endpoint, body, opts) => request("DELETE", endpoint, { ...opts, body }),
};
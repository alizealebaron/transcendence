/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* api.js                                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 15:31:24 by alebaron        #+#    #+#              */
/* Updated: 2026/10/12 15:37:36 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

const API_BASE_URL = "https://ft_showdown.42.localhost/api"

/* +---------------------------------------------------------------------+ */
/* |                            Appel à l'API                            | */
/* +---------------------------------------------------------------------+ */

export async function apiRequest(path, { token, headers, ...options } = {}) 
{
	const requestHeaders = new Headers(headers);
	requestHeaders.set("Accept", "application/json");

	if (token) 
	{
		requestHeaders.set("Authorization", `Bearer ${token}`);
	}

	const response = await fetch(
		`${API_BASE_URL}/${path.replace(/^\/+/, "")}`,
		{ ...options, headers: requestHeaders },
	);

	const responseText = await response.text();
	let data = null;

	if (responseText) {
		try {
		data = JSON.parse(responseText);
		} catch {
		data = responseText;
		}
	}

	if (!response.ok) 
	{
		const message =
		typeof data === "object" && data !== null
			? data.message || data.status
			: data;
		const error = new Error(message || `Request failed (${response.status})`);
		error.status = response.status;
		error.data = data;
		throw error;
	}

	return data;
}
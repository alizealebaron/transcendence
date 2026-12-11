/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* queryKeys.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 09:39:43 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 11:14:34 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

export const healthKeys = {
	all: ["health"],
};

export const userKeys = {
	all: ["users"],
	me: () => [...userKeys.all, "me"],
	lists: () => [...userKeys.all, "list"],
	detail: (id) => [...userKeys.all, "detail", id],
};

export const loginKeys = {
	all: ["login"]
};

export const friendKeys = {
	all: ["friends"],
	lists: () => [...friendKeys.all, "list"],
	requests: () => [...friendKeys.all, "requests"],
};

export const teamKeys = {
	all: ["teams"],
	lists: () => [...teamKeys.all, "list"],
	requests: () => [...teamKeys.all, "requests"],
	detail: (id) => [...teamKeys.all, "detail", id],
};

export const pokemonKeys = {
	all: ["pokemons"],
	lists: () => [...pokemonKeys.all, "list"],
	detail: (id) => [...pokemonKeys.all, "detail", id],
};

export const itemKeys = {
	all: ["items"],
	lists: () => [...itemKeys.all, "list"]
};

export const natureKeys = {
	all: ["natures"],
	lists: () => [...natureKeys.all, "list"]
};
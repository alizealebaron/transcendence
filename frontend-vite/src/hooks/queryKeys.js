/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* queryKeys.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 09:39:43 by alebaron        #+#    #+#              */
/* Updated: 2026/10/15 15:56:09 by alebaron        ###   ########.fr       */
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
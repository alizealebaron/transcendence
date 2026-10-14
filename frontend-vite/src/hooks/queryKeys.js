/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* queryKeys.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 09:39:43 by alebaron        #+#    #+#              */
/* Updated: 2026/10/14 15:25:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

export const healthKeys = {
	all: ["health"],
};

export const userKeys = {
	all: ["users"],
	lists: () => [...userKeys.all, "list"],
	detail: (id) => [...userKeys.all, "detail", id],
};
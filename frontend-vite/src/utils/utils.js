/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* utils.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 14:51:57 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 13:57:56 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                 Formattage de chaîne de caractère                   | */
/* +---------------------------------------------------------------------+ */

export function capitalizeFirst(str) 
{
	if (!str) return "";
	return str.charAt(0).toUpperCase() + str.slice(1);
}

export function capitalizeAndSpace(str) 
{
	if (!str) return "";
	return capitalizeFirst(str.replaceAll("-", " "));
}

export function normalize(str) 
{
	if (!str) return "";
	return str.toLowerCase().replaceAll("-", " ");
}

export function capitalizeWordsAndSpace(str) 
{
	if (!str) return "";
	return str.split("-").map(capitalizeFirst).join(" ");
}

export function capitalizeWordsKeepDash(str) 
{
	if (!str) return "";
	return str.split("-").map(capitalizeFirst).join("-");
}
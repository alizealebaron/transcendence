/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useDebounce.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/27 12:09:43 by alebaron        #+#    #+#              */
/* Updated: 2026/10/27 12:10:01 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useState, useEffect } from "react";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

export default function useDebounce(value, delay = 500) 
{
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const timer = setTimeout(() => setDebouncedValue(value), delay);

		// Nettoyage : annule le timer si `value` change avant la fin du délai
		return () => clearTimeout(timer);
	}, [value, delay]);

	return debouncedValue;
}
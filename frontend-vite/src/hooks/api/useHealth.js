/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useHealth.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 14:26:36 by alebaron        #+#    #+#              */
/* Updated: 2026/10/14 09:44:38 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery } from "@tanstack/react-query";
import * as healthService from "../../services/healthService";
import { healthKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

export const useHealth = () =>
	useQuery({
		queryKey: healthKeys.all,
		queryFn: ({ signal }) => healthService.getHealth(signal),
});
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useLogout.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/16 16:51:00 by alebaron        #+#    #+#              */
/* Updated: 2026/10/16 16:55:51 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as logoutService from "../../services/logoutService";
import { userKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

export const useLogout = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: logoutService.postLogout,
		onSuccess: async () => {
			// On bloque les queries qui pourraient être en parrallèle (même si bon normalement c'est ok)
			await queryClient.cancelQueries({ queryKey: userKeys.me() });
			// On réinitialise le cache des données à propos de la commande /me
			queryClient.setQueryData(userKeys.me(), null);
            // On clear toutes les données en cache
            queryClient.clear()
		},
	});
};

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useUser.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 15:20:00 by alebaron        #+#    #+#              */
/* Updated: 2026/10/14 15:24:47 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as userService from "../services/userService";
import { userKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === POST === */

export const useCreateUser = () => {
	const queryClient = useQueryClient();

	return useMutation(
	{
		mutationFn: (data) => userService.createUser(data),
		onSuccess: () => {
			// la liste en cache ne contient pas le nouvel utilisateur : on la périme
			queryClient.invalidateQueries({ queryKey: userKeys.lists() });
		},
	});
};

// export const useUsers = () =>
//   useQuery({
//     queryKey: userKeys.lists(),
//     queryFn: ({ signal }) => userService.getUsers(signal),
//   });

// export const useUser = (id) =>
//   useQuery({
//     queryKey: userKeys.detail(id),
//     queryFn: ({ signal }) => userService.getUser(id, signal),
//     enabled: !!id,
//   });
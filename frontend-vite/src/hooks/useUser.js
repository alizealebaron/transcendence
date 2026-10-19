/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useUser.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 15:20:00 by alebaron        #+#    #+#              */
/* Updated: 2026/10/15 17:36:27 by alebaron        ###   ########.fr       */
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

/* === GET === */

export const useGetUsers = () =>
	useQuery({
		queryKey: userKeys.lists(),
		queryFn: ({ signal }) => userService.getUsers(signal),
});

export const useGetUser = (id) =>
	useQuery({
		queryKey: userKeys.detail(id),
		queryFn: ({ signal }) => userService.getUser(id, signal),
		enabled: !!id,
});

export const useGetMe = () =>
	useQuery({
		queryKey: userKeys.me(),
		queryFn: async ({ signal }) => {
			const response = await userService.getMe(signal);
			return {
				user_id: response.profile.user_id,
				user_name: response.profile.user_name,
				user_avatar: response.profile.user_avatar,
				user_role: response.profile.user_role,
			};
		},
	});
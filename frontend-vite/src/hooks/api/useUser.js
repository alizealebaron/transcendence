/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useUser.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/14 15:20:00 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 16:29:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as userService from "../../services/userService";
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

/* === PUT === */

export const useUpdateUser = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data) => userService.updateUser(data),
		onSuccess: () => {
			// le profil connecté et les listes peuvent être périmés
			queryClient.invalidateQueries({ queryKey: userKeys.me() });
			queryClient.invalidateQueries({ queryKey: userKeys.lists() });
		},
	});
};

export const useUploadAvatar = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (file) => userService.uploadAvatar(file),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: userKeys.all });
		},
	});
};

/* === DELETE === */

export const useDeleteUser = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data) => userService.deleteUser(data),
		onSuccess: () => {
			// l'utilisateur n'existe plus : on supprime ses données du cache
			// plutôt que de les refetch (ce qui renverrait une erreur)
			queryClient.removeQueries({ queryKey: userKeys.me() });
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
			// Le back répond 200 sans profil quand il n'y a pas de session :
			// on renvoie null plutôt que de lever une erreur (et ses retries).
			if (response?.authentificated !== true || !response.profile) return null;
			return {
				user_id: response.profile.user_id,
				user_name: response.profile.user_name,
				user_email: response.profile.user_email,
				user_avatar: response.profile.user_avatar,
				user_language: response.profile.user_language,
			};
		},
	});

export const useGetMeFull = () =>
	useQuery({
		queryKey: userKeys.me(),
		queryFn: ({ signal }) => userService.getMe(signal),
	});


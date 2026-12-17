/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useTeam.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/10 12:46:06 by alebaron        #+#    #+#              */
/* Updated: 2026/11/27 16:08:20 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as teamService from "../../services/teamService";
import { teamKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === Queries === */

export const useGetMyTeam = (enabled = true) => useQuery(
{
	queryKey: teamKeys.lists(),
	queryFn: ({ signal }) => teamService.getMyTeam(signal),
	enabled
});

export const useGetATeam = (id) =>
	useQuery({
		queryKey: teamKeys.detail(id),
		queryFn: ({ signal }) => teamService.getATeam(id, signal),
		enabled: !!id && id !== 'temp',
});

/* === Mutation === */

/* == POST == */

export const useCreateTeam = () => {

	const queryClient = useQueryClient();

	return useMutation(
	{
		mutationFn: (data) => teamService.createTeam(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamKeys.lists() });
		},
	});

};

export const useValidateTeam = () => {

	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ data }) => teamService.validateTeam(data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamKeys.all });
		},
	});
};

/* == PUT == */

export const useModifyTeam = () => {

	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }) => teamService.modifyTeam(id, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamKeys.all });
		},
	});
};

/* == PATCH == */

export const useModifyTeamName = () => {

	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, data }) => teamService.modifyTeamName(id, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: teamKeys.all });
		},
	});
};

/* == DELETE == */

export const useDeleteTeam = () => {

	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data) => teamService.deleteTeam(data),
		onSuccess: () => {
			// On invalide les données déjà existantes
			queryClient.invalidateQueries({ queryKey: teamKeys.lists() });
		},
	});

};

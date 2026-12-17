/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useFriend.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/28 16:17:05 by alebaron        #+#    #+#              */
/* Updated: 2026/10/28 16:27:41 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as friendService from "../../services/friendService";
import { friendKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

// === Queries ===
export const useFriends = (enabled = true) =>
	useQuery({
		queryKey: friendKeys.lists(),
		queryFn: ({ signal }) => friendService.getFriends(signal),
		enabled,
	});

export const useFriendRequests = (enabled = true) =>
	useQuery({
		queryKey: friendKeys.requests(),
		queryFn: ({ signal }) => friendService.getRequests(signal),
		enabled,
	});

// === Mutations ===

export const useSendFriendRequest = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => friendService.sendRequest(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: friendKeys.requests() });
		},
	});
};

export const useAcceptFriendRequest = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => friendService.acceptRequest(id),
		onSuccess: () => {
			// La demande disparaît ET un nouvel ami apparaît
			queryClient.invalidateQueries({ queryKey: friendKeys.requests() });
			queryClient.invalidateQueries({ queryKey: friendKeys.lists() });
		},
	});
};

export const useDeclineFriendRequest = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => friendService.declineRequest(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: friendKeys.requests() });
		},
	});
};

export const useDeleteFriend = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id) => friendService.deleteFriend(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: friendKeys.lists() });
		},
	});
};
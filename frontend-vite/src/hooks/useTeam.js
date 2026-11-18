/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useTeam.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/10 12:46:06 by alebaron        #+#    #+#              */
/* Updated: 2026/11/17 05:46:31 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as teamService from "../services/teamService";
import { teamKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

// === Queries ===

export const useGetMyTeam = () => useQuery(
{
    queryKey: teamKeys.lists(),
    queryFn: ({ signal }) => teamService.getMyTeam(signal),
});

export const useGetATeam = (id) =>
    useQuery({
        queryKey: teamKeys.detail(id),
        queryFn: ({ signal }) => teamService.getATeam(id, signal),
        enabled: !!id,
});

// === Mutation ===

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

/* === POST === */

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
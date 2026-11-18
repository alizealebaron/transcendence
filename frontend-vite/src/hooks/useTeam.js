/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useTeam.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/10 12:46:06 by alebaron        #+#    #+#              */
/* Updated: 2026/11/10 12:47:20 by alebaron        ###   ########.fr       */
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

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useNature.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 11:14:18 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 11:15:56 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery } from "@tanstack/react-query";
import * as natureService from "../../services/natureService";
import { natureKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === Queries === */

export const useGetAllNatures = () => useQuery(
{
    queryKey: natureKeys.lists(),
    queryFn: ({ signal }) => natureService.getAllNature(signal),
});
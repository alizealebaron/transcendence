/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useItem.js                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 16:40:32 by alebaron        #+#    #+#              */
/* Updated: 2026/11/23 17:06:45 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery } from "@tanstack/react-query";
import * as itemService from "../../services/itemService";
import { itemKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === Queries === */

export const useGetAllItems = () => useQuery(
{
    queryKey: itemKeys.lists(),
    queryFn: ({ signal }) => itemService.getAllItem(signal),
});
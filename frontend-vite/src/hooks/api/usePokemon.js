/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* usePokemon.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 12:57:54 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 13:01:07 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery } from "@tanstack/react-query";
import * as pokemonService from "../../services/pokemonService";
import { pokemonKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === Queries === */

export const useGetAllPokemon = () => useQuery(
{
    queryKey: pokemonKeys.lists(),
    queryFn: ({ signal }) => pokemonService.getAllPokemon(signal),
});

export const useGetAPokemon = (id) =>
    useQuery({
        queryKey: pokemonKeys.detail(id),
        queryFn: ({ signal }) => pokemonService.getAPokemon(id, signal),
        enabled: id != null,
});
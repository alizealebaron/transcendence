/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useLogin.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/15 15:53:34 by alebaron        #+#    #+#              */
/* Updated: 2026/10/15 15:58:14 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as loginService from "../services/loginService";
import { loginKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === POST === */

export const useLogin = () => {

	const queryClient = useQueryClient();
	return useMutation({mutationFn: (data) => loginService.postLogin(data)});

};
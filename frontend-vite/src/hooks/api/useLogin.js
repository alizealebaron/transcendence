/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useLogin.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/15 15:53:34 by alebaron        #+#    #+#              */
/* Updated: 2026/10/16 12:05:00 by alebaron       ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as loginService from "../../services/loginService";
import { userKeys } from "./queryKeys";

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

/* === POST === */

export const useLogin = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data) => loginService.postLogin(data),
		onSuccess: (response) => {
			queryClient.setQueryData(userKeys.me(), response.user);
		},
	});

};

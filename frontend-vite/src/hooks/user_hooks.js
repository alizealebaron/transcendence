/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* user_hooks.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 11:17:20 by alebaron        #+#    #+#              */
/* Updated: 2026/10/13 11:23:26 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import React, {useState, useEffect} from 'react';
import * as userService from "../services/user_services";

export const useGetUsers = () => {

	const [items, setItems] = useState([]);
	const [refresh, setRefresh] = useState(false);

	useEffect(() => {
		userService.getUsers().then(({ items }) => {
		setItems(items);
		});
	}, [refresh]);

	const refreshItems = () => {
		setRefresh(!refresh);
	};

	return { items, refreshItems };
};
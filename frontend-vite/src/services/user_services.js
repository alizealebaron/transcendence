/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* user_services.js                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/13 11:07:59 by alebaron        #+#    #+#              */
/* Updated: 2026/10/13 11:15:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { api } from "../adapters/api";

const resource = "profile";

export const getUsers = () => api.get(resource).then((data) => data.json());

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ProtectedRoute.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/28 10:43:21 by alebaron        #+#    #+#              */
/* Updated: 2026/10/28 10:45:08 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { Navigate, Outlet, useLocation } from "react-router";
import { useSession } from "../hooks/api/useSession";

/* +---------------------------------------------------------------------+ */
/* |                             Components                              | */
/* +---------------------------------------------------------------------+ */

export default function ProtectedRoute() 
{
	const { isLoading, isAuthenticated } = useSession();
	const location = useLocation();

	if (isLoading) return <div>Chargement...</div>;

	if (!isAuthenticated) {
		// "from" permet de revenir sur la page demandée après connexion
		return <Navigate to="/" replace state={{ from: location }} />;
	}

	return <Outlet />;
}
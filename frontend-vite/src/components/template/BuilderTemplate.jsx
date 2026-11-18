/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderTemplate.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/17 05:28:07 by alebaron        #+#    #+#              */
/* Updated: 2026/11/17 06:21:25 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import * as React from 'react';

// Components
import LinkButton from '../atoms/button/LinkButton';

// Hooks
import { useParams } from "react-router";
import { useGetATeam } from '../../hooks/useTeam';
import { Navigate, Outlet, useLocation } from "react-router";

/* +---------------------------------------------------------------------+ */
/* |                              Template                               | */
/* +---------------------------------------------------------------------+ */

export default function BuilderTemplate() 
{
    // == Hook de récupération de l'ID de l'équipe == //
    const { teamId } = useParams();

	// == Hook d'appel à l'API == //
	const { data, isLoading, error } = useGetATeam(teamId);

	// == Hook de localisation == //
	const location = useLocation();

	if (isLoading) return <p>Chargement…</p>;

	if (error && teamId != "temp") {
		return <Navigate to="/" replace state={{ from: location }} />;
	}

	return (
		<>
			<LinkButton label={}/>
		</>
	);
}
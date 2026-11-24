/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderView.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/16 19:11:05 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 10:47:28 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import Header from '../components/template/Header';
import BuilderTemplate from '../components/template/BuilderTemplate';
import Footer from '../components/template/Footer';

// Hooks
import { useParams } from "react-router";
import { useGetATeam } from '../hooks/api/useTeam';
import { Navigate, useLocation } from "react-router";

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function BuilderView()
{
    // == Hook de récupération de l'ID de l'équipe == //
    const { teamId } = useParams();

	// == Hook d'appel à l'API == //
	const { data, isLoading, error } = useGetATeam(teamId);

	// == Hook de localisation == //
	const location = useLocation();

    // Retour à l'écran d'accueil si on essaie de forcer une qui n'est pas à nous
	if (error && teamId != "temp") {
		return <Navigate to="/" replace state={{ from: location }} />;
	}

	return (
		<>
			<Header />
				<div className="min-h-[79vh] md:min-h-[88vh] p-5">
                    {isLoading && (<p>Chargement…</p>)}
                    {!isLoading && (<BuilderTemplate data={data}/>)}
				</div>
			<Footer />
		</>
	);
}
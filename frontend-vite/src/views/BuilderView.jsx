/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderView.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/16 19:11:05 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 13:42:39 by alebaron        ###   ########.fr       */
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
import { useGetAllPokemon } from '../hooks/api/usePokemon';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function BuilderView()
{
	// == Hook de récupération de l'ID de l'équipe == //
	const { teamId } = useParams();
	const { t } = useTranslation();

	// == Hook d'appel à l'API == //
	const { data, isLoading, error } = useGetATeam(teamId);
	const getAllMons = useGetAllPokemon();

	// == Hook de localisation == //
	const location = useLocation();

	// Retour à l'écran d'accueil si on essaie de forcer une qui n'est pas à nous
	if (error && teamId != "temp") {
		return <Navigate to="/" replace state={{ from: location }} />;
	}

	const pokemons = getAllMons.data?.pkmList;
	const isPageLoading = isLoading || getAllMons.isLoading || !pokemons;

	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<div className="flex-1 p-5">
				{getAllMons.error ? (
					<p>{t('common.error')} : {getAllMons.error.message}</p>
				) : isPageLoading ? (
					<p>{t('common.loading')}</p>
				) : (
					<BuilderTemplate data={data} pokemons={pokemons} team_id={teamId}/>
				)}
			</div>
			<Footer />
		</div>
	);
}
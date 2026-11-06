/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Teambuilder.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:00:47 by alebaron        #+#    #+#              */
/* Updated: 2026/11/06 14:11:32 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

/* Récupération des autres components + react */
import React from 'react';
import Header from '../components/template/Header';
import Footer from '../components/template/Footer';
import TeambuilderSelection from '../components/template/TeambuilderSelection';
import Subtitle from '../components/atoms/Subtitle';

/* Récupération des hooks */
import { useGetMe } from '../hooks/useUser';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function TeambuilderView() {

	const { t } = useTranslation();
	const { data, error, isLoading } = useGetMe();

	return (
		<>
			<Header />
			<div className="min-h-[79vh] md:min-h-[88vh] p-5">

				<Subtitle text={t("navigation.teambuilder")} class_css="subtitle mt-1 mb-6" />

				{isLoading && (<p className='text-center'>Chargement…</p>)}
				{error && (<p className='text-center'>Erreur {error.status} : {error.message}</p>)}
				{!error && !isLoading && (<TeambuilderSelection user={data}/>)}

			</div>
			<Footer />
		</>
	);
}

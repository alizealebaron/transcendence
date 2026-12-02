/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Teambuilder.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:00:47 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 10:42:37 by alebaron        ###   ########.fr       */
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
import Subtitle from '../components/atoms/text/Subtitle';

/* Récupération des hooks */
import { useSession } from '../hooks/api/useSession';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function TeambuilderView() {

	const { t } = useTranslation();
	const { user, isLoading } = useSession();

	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<div className="flex-1 flex flex-col p-5 text-center">

				<Subtitle text={t("teambuilder.title")} class_css="subtitle mt-1 mb-6" />

				{isLoading && (<p className='text-center'>Chargement…</p>)}
				{!isLoading && (<TeambuilderSelection user={user}/>)}

			</div>
			<Footer />
		</div>
	);
}

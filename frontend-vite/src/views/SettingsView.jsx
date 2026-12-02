/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsView.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 17:29:55 by alebaron        #+#    #+#              */
/* Updated: 2026/11/01 15:24:06 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

/* Récupération des autres components + react */
import React, { useState } from 'react';
import Header from '../components/template/Header';
import Footer from '../components/template/Footer';
import Subtitle from '../components/atoms/text/Subtitle';
import UserSettings from '../components/template/UserSettings';

/* Récupération des hooks */
import { useGetMeFull, useGetMe } from '../hooks/api/useUser';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function SettingsView() {

	const { t } = useTranslation();
	const { data, error, isLoading } = useGetMe();

	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<div className="flex-1 p-5">

				<Subtitle text={t("navigation.settings")} class_css="subtitle mt-1 mb-6" />

				{isLoading && (<p className='text-center'>Chargement…</p>)}
				{error && (<p className='text-center'>Erreur {error.status} : {error.message}</p>)}
				{!error && !isLoading && (<UserSettings user={data}/>)}

			</div>
			<Footer />
		</div>
	);
}

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsView.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 17:29:55 by alebaron        #+#    #+#              */
/* Updated: 2026/10/30 13:08:44 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

/* Récupération des autres components + react */
import React, { useState } from 'react';
import Header from '../components/organisms/Header';
import Footer from '../components/organisms/Footer';
import Subtitle from '../components/atoms/Subtitle';
import UserSettings from '../components/organisms/UserSettings';

/* Récupération des hooks */
import { useGetMeFull, useGetMe } from '../hooks/useUser';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function SettingsView() {

	const { t } = useTranslation();
	const { data, error, isLoading } = useGetMe();

	return (
		<>
		<Header />
		<div className="min-h-[79vh] md:min-h-[88vh] p-5">

			<Subtitle text={t("navigation.settings")} class_css="subtitle mt-1 mb-6" />

			{isLoading && (<p className='text-center'>Chargement…</p>)}
			{error && (<p className='text-center'>Erreur {error.status} : {error.message}</p>)}
			{!error && !isLoading && (<UserSettings user={data}/>)}

		</div>
		<Footer />
		</>
	);
}

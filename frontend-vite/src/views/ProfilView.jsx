/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ProfilView.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 11:14:05 by alebaron        #+#    #+#              */
/* Updated: 2026/11/30 14:08:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

/* Récupération des autres components + react */
import React from 'react';
import Header from '../components/template/Header';
import Footer from '../components/template/Footer';
import UserProfil from '../components/template/UserProfil';

/* Récupération des hooks */
import { useLocation } from 'react-router';
import { useGetUser } from '../hooks/api/useUser';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function ProfilView() {

	const location = useLocation();
	const name = location.pathname.split("/profile/")[1];
	const { data, error, isLoading, refetch } = useGetUser(name);

	let user = null;
	if (!error && !isLoading)
	{
		user = data.profile;
	}

	return (
		<div className="flex flex-col min-h-screen">
			<Header />
			<div className="flex-1 py-8 px-3">
				{isLoading && (<p className='text-center'>Chargement…</p>)}
				{error && (<p className='text-center'>Erreur {error.status} : {error.message}</p>)}
				{!error && !isLoading && (<UserProfil user={user}/>)}
			</div>
			<Footer />
		</div>
	);
}
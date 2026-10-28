/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ProfilView.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 11:14:05 by alebaron        #+#    #+#              */
/* Updated: 2026/10/22 16:02:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

/* Récupération des autres components + react */
import React from 'react';
import Header from '../components/organisms/Header';
import Footer from '../components/organisms/Footer';
import UserProfil from '../components/organisms/UserProfil';

/* Récupération des hooks */
import { useLocation } from 'react-router';
import { useGetUser } from '../hooks/useUser';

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
		<>
			<Header />
			<div className="py-8 px-3 min-h-[79vh] md:min-h-[87vh]">
				{isLoading && (<p className='text-center'>Chargement…</p>)}
				{error && (<p className='text-center'>Erreur {error.status} : {error.message}</p>)}
				{!error && !isLoading && (<UserProfil user={user}/>)}
			</div>
			<Footer />
		</>
	);
}
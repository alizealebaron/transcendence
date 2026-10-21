/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ProfilView.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 11:14:05 by alebaron        #+#    #+#              */
/* Updated: 2026/10/21 17:41:39 by alebaron        ###   ########.fr       */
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
	const name = location.pathname.split("/profil/")[1];
	const { data, error, isLoading, refetch } = useGetUser(name);

	if (isLoading) return <p>Chargement…</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	const user = data.profile;

	return (
		<>
			<Header />
			<UserProfil user={user}/>
			<Footer />
		</>
	);
}
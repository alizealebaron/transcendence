/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BurgerNavigation.jsx                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/17 12:44:01 by alebaron        #+#    #+#              */
/* Updated: 2026/11/30 14:06:47 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../organisms.css';
import React from 'react';
import { useTranslation } from 'react-i18next';
import LinkButton from '../../atoms/button/LinkButton';
import { useSession } from '../../../hooks/api/useSession';
import { useLogout } from '../../../hooks/api/useLogout';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const BurgerNavigation = ({ mode, onClose }) => {

	// On retourne rien si la fenêtre n'est pas ouverte
	if (!mode) return null;

	// On va chercher la traduction
	const { t } = useTranslation();

	// Récupération de si l'utilisateur est connecté ou non, une seule fois (oui je copie colle ce commentaire à chaque fois aussi)
	const { user, isAuthenticated } = useSession();

	// On déclare le hooks maintenant sinon je crois c'est illégale <- c'est surtout illégal d'écrire illégal avec un e
	const { mutate } = useLogout();

	// Fonction qui sert à se déconnecter
	function handleLogout()
	{
		if (isAuthenticated)
		{
			onClose();
			mutate();
		}
		else 
		{
			console.warn("Bah chef, tu peux pas te déco si t'es pas co, ça va pas à la tête.")
		}
	}

	// Sinon on affiche un truc genre la navigation
	return (
		<div className="fixed top-18 right-0 z-50">
			<div className="burger-navigation-panel justify-items-center bg-blue1 grid grid-cols-1 gap-8 z-10 w-screen md:w-xs text-center text-whit1 p-8">
				<a className="link_nav" href={"/profile/" + user.user_name}>{t('navigation.profil')}</a>
				<a className="link_nav" href="/teambuilder">{t('navigation.teambuilder')}</a>
				<a className="link_nav" href="/friends">{t('navigation.friend')}</a>
				<a className="link_nav" href="/leaderboard">{t('navigation.leaderboard')}</a>
				<a className="link_nav" href="/settings">{t('navigation.settings')}</a>
				<LinkButton label={t('navigation.logout')} onclick={handleLogout} class_css="btn btn-red w-40"/>
			</div>
		</div>
	);
}

export default BurgerNavigation;
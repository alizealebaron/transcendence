/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Navigation.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:33:05 by alebaron        #+#    #+#              */
/* Updated: 2026/10/20 18:01:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import LinkButton from '../../atoms/button/LinkButton';
import { useTranslation } from 'react-i18next';
import { useSession } from '../../../hooks/api/useSession';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const Navigation = () => {

	// Récupération de si l'utilisateur est connecté ou non, une seule fois
	const { user, isAuthenticated } = useSession();

	// Changement du style selon si on est connecté ou non
	let class_css = isAuthenticated ? "md:grid-cols-4" : "md:grid-cols-3";
	class_css = "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6 " + class_css

    const { t } = useTranslation();
    return (
        <div className={class_css}>
            <LinkButton label={t('navigation.searchUser')}  class_css="big-btn btn-blue w-full"/>
            <LinkButton label={t('navigation.teambuilder')} class_css="big-btn btn-blue w-full" onclick={() => window.location.href='/teambuilder'}/>
			{isAuthenticated && (<LinkButton label={t('navigation.spectate')} class_css="big-btn btn-blue w-full"/>)}
            <LinkButton label={t('navigation.leaderboard')} class_css="big-btn btn-blue w-full" onclick={() => window.location.href='/leaderboard'}/>
        </div>
    );
};
 
export default Navigation;
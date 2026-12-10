/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Navigation.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:33:05 by alebaron        #+#    #+#              */
/* Updated: 2026/11/30 12:28:11 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React, { useState, useCallback } from 'react';
import LinkButton from '../../atoms/button/LinkButton';
import { useTranslation } from 'react-i18next';
import { useSession } from '../../../hooks/api/useSession';
import SearchPlayerModal from '../../organisms/modal/SearchPlayerModal';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const Navigation = () => {

	// Récupération de si l'utilisateur est connecté ou non, une seule fois
	const { isAuthenticated } = useSession();

	// Gestion de la modal de validation
	const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
	const closeSearchModal = useCallback(() => setIsSearchModalOpen(false), []);

	// Changement du style selon si on est connecté ou non
	let class_css = isAuthenticated ? "md:grid-cols-3" : "md:grid-cols-3";
	class_css = "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6 " + class_css

    const { t } = useTranslation();
    return (
		<>
			<div className={class_css}>
				<LinkButton label={t('navigation.searchUser')}  class_css="big-btn btn-blue w-full" onclick={() => setIsSearchModalOpen(true)}/>
				<LinkButton label={t('navigation.teambuilder')} class_css="big-btn btn-blue w-full" onclick={() => window.location.href='/teambuilder'}/>
				{/* {isAuthenticated && (<LinkButton label={t('navigation.spectate')} class_css="big-btn btn-blue w-full"/>)} */}
				<LinkButton label={t('navigation.leaderboard')} class_css="big-btn btn-blue w-full" onclick={() => window.location.href='/leaderboard'}/>
			</div>
			<SearchPlayerModal mode={isSearchModalOpen} onClose={closeSearchModal} />
		</>
    );
};
 
export default Navigation;
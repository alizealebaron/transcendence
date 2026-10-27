/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserProfil.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 17:40:01 by alebaron        #+#    #+#              */
/* Updated: 2026/10/22 16:02:18 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import BorderedAvatar from '../molecules/BorderedAvatar';
import StatBox from '../molecules/StatBox';
import Subtitle from '../atoms/Subtitle';
import Text from '../atoms/Text';
import LinkButton from '../atoms/LinkButton';

import { useTranslation } from 'react-i18next';
import { useSession } from '../../hooks/useSession';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserProfil = ({user}) => {

	const { t } = useTranslation();
	const session  = useSession();

	const winrate = user.user_win + user.user_loose == 0 ? 0 : Math.round((user.user_win / (user.user_loose + user.user_win)) * 100);

	// Pour avoir accès à l'option pour ajouter en ami il faut: être connecté, ne pas être le même user, ne pas déjà avoir le user en ami
	// On ne peut pas s'ajouter en ami soi-même sinon c'est un peu de la schizophrénie et c'est une maladie. (Pas fou).
	const print_add_friend = session.isAuthenticated && (session.user.user_name != user.user_name);

	return (
		<>
			<BorderedAvatar user={user} class_css={"border-avatar border-avatar-yell aspect-square w-40 m-auto"}/>
			<Subtitle text={user.user_name} class_css={"profil-subtitle subtitle m-3"}/>

			{/* Affichage du bouton d'amitié si les conditions sont requises*/}
			{ print_add_friend && (
                <div className='flex flex-col items-center'>
					<LinkButton label={t('profil.addfriend')} class_css="btn btn-yell text-center content-center"/>	
				</div>
            )}

			<Text text={"Elo: "+ user.user_elo} class_css="text-center mt-5"/>
			
			<div className="grid grid-cols-2 gap-5 m-3">
				<StatBox stat={user.user_win} text={t('profil.win')} stat_css="atoms-text-yell"/>
				<StatBox stat={user.user_loose} text={t('profil.loose')} stat_css="atoms-text-red"/>
			</div>
			<StatBox stat={winrate + "%"} text={t('profil.winrate')} class_css="mx-3" stat_css="atoms-text-blue"/>
		</>
	);
};

export default UserProfil;


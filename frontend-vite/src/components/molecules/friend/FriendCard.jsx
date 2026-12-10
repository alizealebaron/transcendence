/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* FriendCard.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/29 11:33:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/29 13:39:18 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Text from '../../atoms/text/Text';
import BorderedAvatar from '../image/BorderedAvatar';
import { useTranslation } from 'react-i18next';


/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const FriendCard = ({ user, children, is_friend = false }) => {

	const { t } = useTranslation();

	return (
		<div className="flex items-center justify-between gap-5 border-blue0 rounded border-2 bg-blue1 py-1 px-2">
			<div className="flex items-center gap-5">
				<BorderedAvatar class_css="border-avatar border-avatar-blue w-12" user={user} />
				<div>
					<a href={"/profile/" + user.user_name}>
						<Text class_css="w-25 md:w-60 font-bold" text={user.user_name} />
					</a>
					{is_friend && (user.is_online ? (
						<div className="flex items-center gap-1.5 text-xs text-green">
							<span className="h-2.5 w-2.5 rounded-full bg-green"></span>
							<span>{t('friends.online')}</span>
						</div>
					) : (
						<div className="flex items-center gap-1.5 text-xs text-error">
							<span className="h-2.5 w-2.5 rounded-full bg-error"></span>
							<span>{t('friends.offline')}</span>
						</div>
					))}
				</div>
			</div>
			<div>
				{children}
			</div>
		</div>
	);
};

export default FriendCard;
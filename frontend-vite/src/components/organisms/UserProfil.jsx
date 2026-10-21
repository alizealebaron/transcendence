/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserProfil.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 17:40:01 by alebaron        #+#    #+#              */
/* Updated: 2026/10/21 17:42:27 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useTranslation } from 'react-i18next';
import BorderedAvatar from '../molecules/BorderedAvatar';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserProfil = ({user}) => {

	const { t } = useTranslation();

	return (
		<div className="p-10">
			<BorderedAvatar user={user} class_css={"border-avatar border-avatar-yell aspect-square w-20 m-auto"}/>
		</div>
	);
};

export default UserProfil;


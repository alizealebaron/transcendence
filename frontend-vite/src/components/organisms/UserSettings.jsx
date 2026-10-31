/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserSettings.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 11:25:50 by alebaron        #+#    #+#              */
/* Updated: 2026/10/30 16:51:44 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import SettingsCard from './SettingsCard';
import SettingsInput from '../molecules/SettingsInput';

import { FaUser } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";

import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserSettings = ({user}) => {

	const { t } = useTranslation();

	return (
		<div className="gris grid-cols-1 place-items-center">
			<SettingsCard title={t('settings.username')} icone={<FaUser />}>
				<SettingsInput placeholder={user.user_name} user={user} text={t('settings.current_username')} value={user.user_name} field="user_name"/>
			</SettingsCard>
			<SettingsCard title={t('settings.email')} icone={<MdOutlineAlternateEmail />}>
				<SettingsInput placeholder={user.user_email} user={user} text={t('settings.current_email')} value={user.user_email} field="user_email"/>
			</SettingsCard>
		</div>
	);

};

export default UserSettings;
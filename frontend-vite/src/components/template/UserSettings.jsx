/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserSettings.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/01 15:16:22 by alebaron        #+#    #+#              */
/* Updated: 2026/11/01 15:16:36 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import SettingsCard from '../organisms/SettingsCard';
import SettingsInput from '../molecules/SettingsInput';

import { FaUser } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { IoLanguage } from "react-icons/io5";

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
			<SettingsCard title={t('settings.language')} icone={<IoLanguage />}>
			</SettingsCard>
		</div>
	);

};

export default UserSettings;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserSettings.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/01 15:16:22 by alebaron        #+#    #+#              */
/* Updated: 2026/11/03 15:21:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState } from 'react';

import SettingsCard from '../organisms/card/SettingsCard';
import SettingsInput from '../molecules/settings/SettingsInput';
import SettingsSelect from '../molecules/settings/SettingsSelect';
import LanguageSwitcher from '../molecules/input/LanguageSwitcher';

import { FaUser } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { IoLanguage } from "react-icons/io5";
import { RiLockPasswordFill } from "react-icons/ri";

import { useTranslation } from 'react-i18next';
import SettingsPassword from '../molecules/settings/SettingsPassword';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserSettings = ({user}) => {

	const { t, i18n } = useTranslation();
	const [ languageDraft, setLanguageDraft ] = useState(user.user_language);

	return (
		<div className="gris grid-cols-1 place-items-center">
			<SettingsCard title={t('settings.username')} icone={<FaUser />}>
				<SettingsInput placeholder={user.user_name} user={user} text={t('settings.current_username')} value={user.user_name} field="user_name"/>
			</SettingsCard>
			<SettingsCard title={t('settings.email')} icone={<MdOutlineAlternateEmail />}>
				<SettingsInput placeholder={user.user_email} user={user} text={t('settings.current_email')} value={user.user_email} field="user_email"/>
			</SettingsCard>
			<SettingsCard title={t('settings.language')} icone={<IoLanguage />}>
				<SettingsSelect
					text={t('settings.current_language')}
					savedValue={user.user_language}
					draftValue={languageDraft}
					setDraft={setLanguageDraft}
					field="user_language"
					onSaved={(lang) => i18n.changeLanguage(lang.toLowerCase())}
				>
					<LanguageSwitcher
						class_css="select select-blue"
						value={languageDraft}
						onChange={setLanguageDraft}
					/>
				</SettingsSelect>
			</SettingsCard>
			<SettingsCard title={t('settings.password')} icone={<RiLockPasswordFill />}>
				<SettingsPassword text={t('settings.current_password')} field="user_password" />
			</SettingsCard>
		</div>
	);

};

export default UserSettings;
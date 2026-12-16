/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserSettings.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/01 15:16:22 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 18:03:19 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState, useCallback } from 'react';

import SettingsCard from '../organisms/card/SettingsCard';
import SettingsInput from '../molecules/settings/SettingsInput';
import SettingsSelect from '../molecules/settings/SettingsSelect';
import LanguageSwitcher from '../molecules/input/LanguageSwitcher';
import LinkButton from '../atoms/button/LinkButton';
import Snackbar from '../molecules/snackbar/Snackbar';
import Alert from '@mui/material/Alert';

import { FaUser } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { IoLanguage } from "react-icons/io5";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaTrash } from "react-icons/fa";

import { useTranslation } from 'react-i18next';
import SettingsPassword from '../molecules/settings/SettingsPassword';
import DeleteAccountModal from '../organisms/modal/DeleteAccountModal';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserSettings = ({user}) => {

	const { t, i18n } = useTranslation();
	const [ languageDraft, setLanguageDraft ] = useState(user.user_language);

	// Gestion de la modal de suppression de compote (je voulais écrire compte mais compote c'est très marrant in the end of the compote)
	const [isModalOpen, setisModalOpen] = useState(false);
	const closeModal = useCallback(() => setisModalOpen(false), []);

	// == Gestion de la snackbar == //
	const [snackbar, setSnackbar] = useState({
		open: false,
		severity: "success",
		message: "",
	});
	
	const showSnackbar = (severity, message) => {
		setSnackbar({ open: true, severity, message });
	};
	
	const closeSnackbar = () => {
		setSnackbar((prev) => ({ ...prev, open: false }));
	};

	return (
		<div className="gris grid-cols-1 place-items-center">
			<SettingsCard title={t('settings.username')} icone={<FaUser />}>
				<SettingsInput placeholder={user.user_name} type="text" user={user} text={t('settings.current_username')} value={user.user_name} field="user_name" showSnackbar={showSnackbar}/>
			</SettingsCard>
			<SettingsCard title={t('settings.email')} icone={<MdOutlineAlternateEmail />}>
				<SettingsInput placeholder={user.user_email} type="email" user={user} text={t('settings.current_email')} value={user.user_email} field="user_email" showSnackbar={showSnackbar}/>
			</SettingsCard>
			<SettingsCard title={t('settings.language')} icone={<IoLanguage />}>
				<SettingsSelect
					text={t('settings.current_language')}
					savedValue={user.user_language}
					draftValue={languageDraft}
					setDraft={setLanguageDraft}
					field="user_language"
					onSaved={(lang) => i18n.changeLanguage(lang.toLowerCase())}
					showSnackbar={showSnackbar}
				>
					<LanguageSwitcher
						class_css="select select-blue"
						value={languageDraft.toLowerCase()}
						onChange={setLanguageDraft}
					/>
				</SettingsSelect>
			</SettingsCard>
			<SettingsCard title={t('settings.password')} icone={<RiLockPasswordFill />}>
				<SettingsPassword text={t('settings.current_password')} field="user_password" showSnackbar={showSnackbar}/>
			</SettingsCard>

			<LinkButton 
				label={<><FaTrash /> {t('settings.delete_account')}</>}
				type="button"
				class_css="btn btn-red"
				onclick={() => setisModalOpen((open) => !open)}
			/>

			<DeleteAccountModal mode={isModalOpen} onClose={closeModal}></DeleteAccountModal>

			{/* Affichage de notifications concernant les update de team */}
			<Snackbar open={snackbar.open} onClose={closeSnackbar}>
				<Alert
					onClose={closeSnackbar}
					severity={snackbar.severity}
					variant="filled"
					sx={{ width: '100%' }}
				>
					{snackbar.message}
				</Alert>
			</Snackbar>
		</div>
	);

};

export default UserSettings;
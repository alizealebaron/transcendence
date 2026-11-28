/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ShowdownModal.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 12:54:14 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 12:55:20 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useEffect, useState } from 'react';
import Modal from '../../molecules/modal/Modal';
import LabelInput from '../../molecules/input/LabelInput';
import LinkButton from '../../atoms/button/LinkButton';

import '../organisms.css';

import { useTranslation } from 'react-i18next';
import { useCreateTeam } from '../../../hooks/api/useTeam';

// Icones
import { IoMdAddCircleOutline } from "react-icons/io";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : false ou true
** onClose  : ferme la modal
*/

const NewTeamModal = ({ mode, onClose, showSnackbar }) => {

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// Return si jamais on a aucun mode.
	if (!mode) return null;

	return (
		<Modal isOpen onClose={onClose} title={t('teambuilder.showdown_export_title')}>

			<h2 className="mb-4 text-center text-xl">{t('teambuilder.showdown_export_title')}</h2>

			

		</Modal>
	);
};

export default NewTeamModal;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BattleModal.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/05 08:52:52 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 13:25:36 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useEffect, useState } from 'react';
import Modal from '../../molecules/modal/Modal';

import '../organisms.css';

import { useTranslation } from 'react-i18next';
import { useGetUsers } from '../../../hooks/api/useUser';

// Icones
import { IoMdAddCircleOutline } from "react-icons/io";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Nombre maximums de résultats affichés
const MAX_SEARCH_RESULTS = 6;

/*
** mode     : false ou true
** onClose  : ferme la modal
*/
const BattleModal = ({ mode, onClose }) => {

	// Récupération de la table de traduction
    const { t } = useTranslation();

	// Initialisation des hooks vers l'API
	const hookUsers = useGetUsers();

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

    return (
        <Modal isOpen onClose={onClose} title={t('battle.modal.title')} taille="max-w-2xl min-h-[60vh]">

            <h2 className="mb-4 text-center text-xl">{t('battle.modal.title')}</h2>

			

        </Modal>
    );
};

export default BattleModal;
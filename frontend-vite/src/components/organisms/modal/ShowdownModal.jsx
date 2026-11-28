/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ShowdownModal.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 12:54:14 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 14:29:56 by alebaron        ###   ########.fr       */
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
import { IoCopyOutline, IoCheckmarkOutline } from "react-icons/io5";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : export | import ou null (fermée)
** onClose  : ferme la modal
*/

const ShowdownModal = ({ mode, onClose, exportShowdown }) => {

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// État pour afficher le retour visuel après la copie
	const [copied, setCopied] = useState(false);

	// Return si jamais on a aucun mode.
	if (!mode) return null;

	// Copie le texte dans le presse-papiers
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(exportShowdown || '');
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error('Impossible de copier le texte :', err);
		}
	};

	return (
		<Modal isOpen onClose={onClose} title={t('teambuilder.showdown_export_title')}>

			<h2 className="mb-4 text-center text-xl">{t('teambuilder.showdown_export_title')}</h2>

			{mode === 'export' && (
				<div className="flex flex-col gap-3 bg-blue1">
					<textarea
						readOnly
						value={exportShowdown || ''}
						onFocus={(e) => e.target.select()}
						className="w-full h-72 p-3 font-mono text-sm border border-yell1 rounded-lg resize-none bg-blue2 focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>

					<button
						type="button"
						onClick={handleCopy}
						className="flex items-center justify-center gap-2 px-4 py-2 text-white transition-colors bg-blue3 rounded-lg hover:bg-blue4 hover:cursor-pointer"
					>
						{copied ? <IoCheckmarkOutline size={20} /> : <IoCopyOutline size={20} />}
						{copied ? t('common.copied') : t('common.copy')}
					</button>
				</div>
			)}

		</Modal>
	);
};

export default ShowdownModal;
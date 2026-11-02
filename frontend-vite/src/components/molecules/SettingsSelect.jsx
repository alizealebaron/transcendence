/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsSelect.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 16:42:55 by alebaron        #+#    #+#              */
/* Updated: 2026/11/02 14:06:51 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React, {useState} from 'react';

import { FaPencilAlt } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";
import { BiSolidErrorCircle } from "react-icons/bi";

import { useTranslation } from 'react-i18next';
import { useUpdateUser } from '../../hooks/useUser';
import LanguageSwitcher from './LanguageSwitcher';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SettingsSelect = ({ text, value, field, children, setter }) => {

	// Mise en place des variables
	const [isEditing, setIsEditing] = useState(false);

	// Récupération des hooks
	const { mutate, error, isPending, reset } = useUpdateUser();

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// Fonctions de modifications
	const startEditing = () => {
		setIsEditing(true);
	};

	const cancelEditing = () => {
		setIsEditing(false);
	};

	const save = () => {
		mutate(
			{ [field]: value.toUpperCase() },
			{
				// On ne quitte le mode édition qu'en cas de succès,
				// sinon l'utilisateur perd sa saisie et ne voit pas l'erreur
				onSuccess: () => setIsEditing(false),
			}
		);
	};

	const handleClickButton = () => (isEditing ? save() : startEditing());

	// Message d'erreur
	const errorMessage = error ? (error.data?.status) : null;

	return (
		<div className='mt-2'>
			<div className='flex justify-between items-center gap-5'>

				{isEditing ? (
					children
				) : (
					<p>{text}: <strong>{value}</strong></p>
				)}

				<button
					className='btn flex items-center gap-2 w-40 justify-center btn-yell'
					onClick={handleClickButton}
					disabled={isPending}
				>
					{isEditing ? (
						<><IoIosSave /> {isPending ? t("common.saving") : t("common.save")}</>
					) : (
						<><FaPencilAlt /> {t("common.modify")}</>
					)}
				</button>
			</div>

			{errorMessage && (
				<p className='text-red-500 text-sm mt-1 flex items-center gap-1'>
					<BiSolidErrorCircle className='shrink-0'/>
					<span className='mt-1'>{errorMessage}</span>
				</p>
			)}
		</div>
	);
};

export default SettingsSelect;
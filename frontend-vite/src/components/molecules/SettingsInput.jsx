/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsInput.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 16:42:55 by alebaron        #+#    #+#              */
/* Updated: 2026/10/30 16:55:43 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React, {useState} from 'react';

import { FaPencilAlt } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";

import { useTranslation } from 'react-i18next';
import { useUpdateUser } from '../../hooks/useUser';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SettingsInput = ({ text, value, field }) => {

	// Mise en place des variables
	const [isEditing, setIsEditing] = useState(false);
	const [inputValue, setInputValue] = useState(value);

	// Récupération des hooks
	const { mutate, error, isPending, reset } = useUpdateUser();

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// Fonctions de modifications
	const startEditing = () => {
		setInputValue(value); // repart de la valeur actuelle
		reset();              // efface une éventuelle erreur précédente
		setIsEditing(true);
	};

	const cancelEditing = () => {
		setInputValue(value);
		reset();
		setIsEditing(false);
	};

	const save = () => {
		const newValue = inputValue.trim();

		// Rien n'a changé : on quitte simplement le mode édition
		if (newValue === value) {
			setIsEditing(false);
			return;
		}

		mutate(
			{ [field]: newValue },
			{
				// On ne quitte le mode édition qu'en cas de succès,
				// sinon l'utilisateur perd sa saisie et ne voit pas l'erreur
				onSuccess: () => setIsEditing(false),
			}
		);
	};

	const handleClickButton = () => (isEditing ? save() : startEditing());

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') save();
		if (e.key === 'Escape') cancelEditing();
	};

	// Message d'erreur
	const errorMessage = error ? (error.response?.data?.message ?? error.message ?? t("common.error")) : null;

	return (
		<div className='mt-2'>
			<div className='flex justify-between items-center gap-5'>

				{isEditing ? (
					<input
						type="text"
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onKeyDown={handleKeyDown}
						disabled={isPending}
						autoFocus
						className='input-big input-blue p-1'
					/>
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
				<p className='text-red-500 text-sm mt-1'>{errorMessage}</p>
			)}
		</div>
	);
};

export default SettingsInput;
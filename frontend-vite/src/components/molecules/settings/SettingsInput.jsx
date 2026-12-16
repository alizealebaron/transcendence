/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsInput.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 16:42:55 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 17:45:43 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React, {useState} from 'react';

import { FaPencilAlt } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";
import { BiSolidErrorCircle } from "react-icons/bi";

import { useTranslation } from 'react-i18next';
import { useUpdateUser } from '../../../hooks/api/useUser';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SettingsInput = ({ text, value, field, showSnackbar, type }) => {

	// Mise en place des variables
	const [isEditing, setIsEditing] = useState(false);
	const [inputValue, setInputValue] = useState(value);
	const [formError, setFormError] = useState(null);

	// Récupération des hooks
	const { mutate, error, isPending, reset } = useUpdateUser();

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// Fonctions de modifications
	const startEditing = () => {
		setInputValue(value); // repart de la valeur actuelle
		setFormError(null);
		reset();              // efface une éventuelle erreur précédente
		setIsEditing(true);
	};

	const cancelEditing = () => {
		setInputValue(value);
		setFormError(null);
		reset();
		setIsEditing(false);
	};

	const save = () => {
		const newValue = inputValue.trim();

		// Vérifications simples avant l'envoi
		if (!newValue) {
			setFormError(t("common.error"));
			return;
		}
		if (field === "user_name" && (newValue.length > 30 || !/^[A-Za-z0-9_-]+$/.test(newValue))) {
			setFormError(t(newValue.length > 30 ? "auth.errors.big_name" : "auth.errors.password.wrong_charac"));
			return;
		}
		if (field === "user_email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newValue)) {
			setFormError(t("auth.errors.invalid_email"));
			return;
		}
		setFormError(null);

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
				onSuccess: () => {
					setIsEditing(false);
					showSnackbar("success", t("settings.success"));
				}
			}
		);
	};

	const handleClickButton = () => (isEditing ? save() : startEditing());

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') save();
		if (e.key === 'Escape') cancelEditing();
	};

	// Message d'erreur
	// const errorMessage = error ? (error.data?.status) : null;

	// Traduire l'erreur
	const getApiErrorMessage = (err) => {
		switch (err.data?.status)
		{
			case "Name is already used.": return t("auth.errors.name_already_exists");
			case "Email is already used.": return t("auth.errors.email_already_exists");
			case "Invalid name, must be at most 30 characters.": return t("auth.errors.big_name");
			case "Invalid name, name must contain only letters, numbers, underscores, and hyphens.": return t("auth.errors.password.wrong_charac");
			case "Invalid Username.": return t("auth.errors.invalid_connexion");
			case undefined: return t("auth.errors.connexion_issues"); // backend injoignable
			default: return t("settings.error.default");
		}
	};

	const errorMessage = formError ?? (error ? getApiErrorMessage(error) : null);

	console.log(type)

	return (
		<div className='mt-2'>
			<div className='flex justify-between items-center gap-5'>

				{isEditing ? (
					<input
						type={type}
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onKeyDown={handleKeyDown}
						disabled={isPending}
						autoFocus
						maxLength={field === "user_name" ? 30 : 254}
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
				<p className='text-red-500 text-sm mt-1 flex items-center gap-1'>
					<BiSolidErrorCircle className='shrink-0'/>
					<span className='mt-1'>{errorMessage}</span>
				</p>
			)}
		</div>
	);
};

export default SettingsInput;
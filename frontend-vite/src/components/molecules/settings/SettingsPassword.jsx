/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsPassword.jsx                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/02 09:47:35 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 18:03:52 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React, {useState} from 'react';
import Label from '../../atoms/text/Label';

import { FaPencilAlt } from "react-icons/fa";
import { IoIosSave } from "react-icons/io";
import { BiSolidErrorCircle } from "react-icons/bi";
import { FaCheckCircle } from "react-icons/fa";

import { useTranslation } from 'react-i18next';
import { useUpdateUser } from '../../../hooks/api/useUser';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SettingsPassword = ({ text, field, showSnackbar }) => {

	const value = "";

	// Mise en place des variables
	const [isEditing, setIsEditing] = useState(false);
	const [inputValue, setInputValue] = useState(value);
	const [secondValue, setSecondValue] = useState(value);
	const [formError, setFormError] = useState(null);
	const [succesMessage, setSuccesMessage] = useState(null);

	// Récupération des hooks
	const { mutate, error, isPending, reset } = useUpdateUser();

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// Traduire l'erreur
	const getApiErrorMessage = (err) => {
		if (!err) return null;
		switch (err.data?.status)
		{
			case "Invalid password, must contain at least 1 lowercase letter.": return t("auth.errors.password.lowercase");
			case "Invalid password, must contain at least 1 uppercase let.": return t("auth.errors.password.uppercase");
			case "Invalid password, must contain at least 1 number.": return t("auth.errors.password.number");
			case "Invalid password, password is too short, must be at least 8 characters.": return t("auth.errors.password.too_short");
			case "Invalid Password.": return t("auth.errors.invalid_connexion");
			case undefined: return t("auth.errors.connexion_issues"); // backend injoignable
			default: return t("settings.error.default");
		}
	};

	const errorMessage = formError ?? getApiErrorMessage(error);

	// Fonctions de modifications
	const startEditing = () => {
		setInputValue(value); // repart de la valeur actuelle
		setFormError(null);
		reset();              // efface une éventuelle erreur précédente
		setIsEditing(true);
	};

	const cancelEditing = () => {
		setInputValue(value);
		setSecondValue(value);
		setFormError(null);
		reset();
		setIsEditing(false);
	};

	const save = () => {
		const newValue = inputValue.trim();

		// Rien n'a changé : on quitte simplement le mode édition
		if (newValue === value) {
			setIsEditing(false);
			setSecondValue("");
			return;
		}

		// Vérifications simples avant l'envoi
		if (newValue.length < 8) { setFormError(t("auth.errors.password.too_short")); return; }
		if (!/[a-z]/.test(newValue)) { setFormError(t("auth.errors.password.lowercase")); return; }
		if (!/[A-Z]/.test(newValue)) { setFormError(t("auth.errors.password.uppercase")); return; }
		if (!/\d/.test(newValue)) { setFormError(t("auth.errors.password.number")); return; }

		// Les deux mot de passe ne sont pas identiques
		if (secondValue != inputValue) 
		{
			setFormError(t("auth.errors.password.mismatch"));
			return;
		}

		setFormError(null);
		mutate(
			{ [field]: newValue },
			{
				// On ne quitte le mode édition qu'en cas de succès,
				// sinon l'utilisateur perd sa saisie et ne voit pas l'erreur
				onSuccess: () => {
					setIsEditing(false);
					setSecondValue("");
					showSnackbar("success", t("settings.success"));
					setFormError(null);
				},
			}
		);
	};

	const handleClickButton = () => (isEditing ? save() : startEditing());

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') save();
		if (e.key === 'Escape') cancelEditing();
	};

	return (
		<div className='mt-2'>
			<div className={isEditing ? 'grid grid-cols-1 gap-5' : 'flex justify-between items-center gap-5'}>

				{isEditing ? (
					<>
						<div>
							<Label label={t("auth.password")} name="password" class_css="lbl"></Label>
							<input
								type="password"
								name="password"
								value={inputValue}
								onChange={(e) => setInputValue(e.target.value)}
								onKeyDown={handleKeyDown}
								disabled={isPending}
								autoFocus
								minLength={8}
								className='input-big input-blue p-1'
							/>
						</div>
						<div>
							<Label label={t("auth.confirmPassword")} name="confirmPassword" class_css="lbl"></Label>
							<input
								type="password"
								name="confirmPassword"
								disabled={isPending}
								value={secondValue}
								onChange={(e) => setSecondValue(e.target.value)}
								className='input-big input-blue p-1'
							/>
						</div>
					</>
				) : (
					<p>{text}</p>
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

			{succesMessage && (
				<p className='text-green-700 text-sm mt-1 flex items-center gap-1'>
					<FaCheckCircle className='shrink-0'/>
					<span className='mt-1'>{succesMessage}</span>
				</p>
			)}
		</div>
	);
};

export default SettingsPassword;
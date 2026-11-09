/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsSelect.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 16:42:55 by alebaron        #+#    #+#              */
/* Updated: 2026/11/03 15:23:31 by alebaron        ###   ########.fr       */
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
import { useUpdateUser } from '../../../hooks/useUser';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SettingsSelect = ({ text, savedValue, draftValue, setDraft, field, onSaved, children }) => {
	const [isEditing, setIsEditing] = useState(false);
	const { mutate, error, isPending, reset } = useUpdateUser();
	const { t } = useTranslation();

	const startEditing = () => setIsEditing(true);

	const cancelEditing = () => {
		setDraft(savedValue); // on revient à la valeur de la DB
		reset();
		setIsEditing(false);
	};

	const save = () => {
		mutate(
			{ [field]: draftValue.toUpperCase() },
			{
				onSuccess: () => {
					onSaved?.(draftValue); // changement de langue ici seulement
					setIsEditing(false);
				},
			}
		);
	};

	const handleClickButton = () => (isEditing ? save() : startEditing());
	const errorMessage = error ? error.data?.status : null;

	return (
		<div className='mt-2'>
			<div className='flex justify-between items-center gap-5'>
				{isEditing ? children : <p>{text}: <strong>{savedValue}</strong></p>}

				<div className='flex gap-2'>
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
			</div>

			{errorMessage && (
				<p className='text-red-500 text-sm mt-1 flex items-center gap-1'>
					<BiSolidErrorCircle className='shrink-0' />
					<span className='mt-1'>{errorMessage}</span>
				</p>
			)}
		</div>
	);
};

export default SettingsSelect;
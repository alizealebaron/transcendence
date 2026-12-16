/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* NewTeamModal.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 14:45:03 by alebaron        #+#    #+#              */
/* Updated: 2026/11/13 17:23:20 by alebaron        ###   ########.fr       */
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

	// Initialisation des hooks vers l'API
	const { mutate, error, isPending, reset } = useCreateTeam();
	
	const [formError, setFormError] = useState(null);

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

	// Traduire l'erreur
	const getApiErrorMessage = (err) => {
		if (!err) return null;
		switch (err.data?.status)
		{
			case "Team name is already used.": return t("teambuilder.error.name_already_use");
			case undefined: return t("auth.errors.connexion_issues"); // backend injoignable
			default: return t("auth.errors.default");
		}
	};

	const errorMessage = formError ?? getApiErrorMessage(error);

    const handleSubmit = (e) => {

        e.preventDefault();
		setFormError(null);

        const form_data = Object.fromEntries(new FormData(e.currentTarget));
		const teamName = String(form_data.name ?? "").trim();

		// Vérification simple : pas de nom vide ou trop long
		if (!teamName || teamName.length > 40) {
			setFormError(t("common.error"));
			return;
		}

		mutate(
			{
				team_name: teamName
			},
			{ 
				onSuccess: () => {
                    showSnackbar("success", t("teambuilder.success.create"));
                    onClose();
                }
			}
		);
    };

    return (
        <Modal isOpen onClose={onClose} title={t('teambuilder.create_team')}>

            <h2 className="mb-4 text-center text-xl">{t('teambuilder.create_team')}</h2>

			{errorMessage && (<p role="alert" className="bg-error p-1 mb-4 text-xs w-60 m-auto rounded text-center">{errorMessage}</p>)}

            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">
                <LabelInput name="name" txt_label={t('teambuilder.team.name')} type="text" class_css="lbl-input" css_input="input-yellow" required={true} maxLength={40}/>

                <LinkButton
                    type="submit"
                    label={<><IoMdAddCircleOutline/>{t('common.create')}</>}
                    class_css="btn btn-blue mt-2"
                />
            </form>

        </Modal>
    );
};

export default NewTeamModal;
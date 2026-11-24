/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DeleteAccountModal.jsx                            :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 12:58:11 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 16:36:54 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useEffect, useState } from 'react';
import Modal from '../../molecules/modal/Modal';
import LabelInput from '../../molecules/input/LabelInput';
import LinkButton from '../../atoms/button/LinkButton';
import { FaTrash } from "react-icons/fa";

import '../organisms.css';

import { useTranslation } from 'react-i18next';
import { useDeleteUser } from '../../../hooks/api/useUser';


/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : true | false (false = modal fermée)
** onClose  : ferme la modal
*/

const DeleteAccountModal = ({ mode, onClose}) => {

	// Récupération de la table de traduction
    const { t } = useTranslation();

	// Initialisation des hooks vers l'API
	const { mutate, error, isPending, reset } = useDeleteUser();
	
    // Gestion des erreurs (mauvais mdp)
	const [formError, setFormError] = useState(null);
	
	// Efface les erreurs quand on ouvre ou ferme
	useEffect(() => {
		reset();
		setFormError(null);
	}, [mode, reset]);

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

	// Traduire l'erreur
	const getApiErrorMessage = (err) => {
		if (!err) return null;
		switch (err.data?.status)
		{
			case "Invalid Password.": return t("auth.errors.invalid_connexion");
			case undefined: return t("auth.errors.connexion_issues"); // backend injoignable
			default: return t("auth.errors.default");
		}
	};	

	const errorMessage = formError ?? getApiErrorMessage(error);

    const handleSubmit = (e) => {

        e.preventDefault();
		setFormError(null);

        const form_data = Object.fromEntries(new FormData(e.currentTarget));

		// Debug
        // console.log(mode, form_data);

        mutate(
			{
				user_password: form_data.password,
			},
			{
				onSuccess: () => {
					window.location.reload();
					onClose();
				},
				onError: (err) => setFormError(getApiErrorMessage(err)),
			}
		);
    };

    return (
        <Modal isOpen={mode} onClose={onClose} title={t('settings.confirm_delete')}>

            <h2 className="mb-4 text-center text-xl">{t('settings.confirm_delete')}</h2>

			{errorMessage && (<p role="alert" className="bg-error p-1 mb-4 text-xs w-60 m-auto rounded text-center">{errorMessage}</p>)}

            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">

                <LabelInput
                    name="password"
                    txt_label={t('auth.password')}
                    type="password"
                    class_css="lbl-input"
                    css_input="input-yellow"
                    autofocus={true}
                    required={true}
                />
      
                <LinkButton
                    type="submit"
                    label={<><FaTrash /> {t('settings.delete_account')}</>}
                    class_css="btn btn-red mt-2"
                />
            </form>
        </Modal>
    );
};

export default DeleteAccountModal;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AuthModal.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 15:34:34 by alebaron        #+#    #+#              */
/* Updated: 2026/10/21 11:20:43 by alebaron        ###   ########.fr       */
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

import { useCreateUser } from "../../../hooks/api/useUser";
import { useLogin } from "../../../hooks/api/useLogin";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : 'login' | 'register' | null (null = modal fermée)
** onClose  : ferme la modal
** onSwitch : change de mode sans fermer la modal ('login' <-> 'register')
*/

const AuthModal = ({ mode, onClose, onSwitch }) => {

	// Récupération de la table de traduction
    const { t, i18n } = useTranslation();
	const language = i18n.resolvedLanguage.toUpperCase();

	// Initialisation des hooks vers l'API
	const register = useCreateUser();
	const login = useLogin();

	const [formError, setFormError] = useState(null);

	// Changement de méthode / textes selon si on se connecte ou s'inscrit
    const isLogin = mode === 'login';
    const title = isLogin ? t('auth.loginTitle') : t('auth.registerTitle');
	const { mutate, error, isPending, reset } = isLogin ? login : register;
	
	// Efface les erreurs quand on ouvre, ferme ou change de mode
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
			case "Name is already used.": return t("auth.errors.name_already_exists");
			case "Email is already used.": return t("auth.errors.email_already_exists");
			case "Invalid name, must be at most 30 characters.": return t("auth.errors.big_name");
			case "Invalid password, must contain at least 1 lowercase letter.": return t("auth.errors.password.lowercase");
			case "Invalid password, must contain at least 1 uppercase let.": return t("auth.errors.password.uppercase");
			case "Invalid password, must contain at least 1 number.": return t("auth.errors.password.number");
			case "Invalid password, password is too short, must be at least 8 characters.": return t("auth.errors.password.too_short");
			case "Invalid name, name must contain only letters, numbers, underscores, and hyphens.": return t("auth.errors.password.wrong_charac");
			case "Invalid Username.": return t("auth.errors.invalid_connexion");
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

		// Vérifications simples avant l'envoi (le navigateur bloque déjà les champs vides)
		const name = String(form_data.name ?? "").trim();
		if (name.length > 30 || !/^[A-Za-z0-9_-]+$/.test(name)) {
			setFormError(t("auth.errors.password.wrong_charac"));
			return;
		}
		if (String(form_data.password ?? "").length < 8) {
			setFormError(t("auth.errors.password.too_short"));
			return;
		}
		if (!isLogin && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(form_data.email ?? "").trim())) {
			setFormError(t("common.error"));
			return;
		}

        // Appel au service d'authentification de l'API
		if (!isLogin) 
		{
			// Vérification côté client, avant d'envoyer quoi que ce soit
			if (form_data.password !== form_data.password2) {
				setFormError(t("auth.errors.password.mismatch"));
				return;
			}
				register.mutate(
					{
						name: form_data.name,
						email: form_data.email,
						password: form_data.password,
						language: language
					},
				{
					onSuccess: () => {
						login.mutate(
							{
								name: form_data.name,
								password: form_data.password,
							},
							{
								onSuccess: () => {
									window.location.reload();
									onClose();
								},
								onError: (err) => setFormError(getApiErrorMessage(err)),
							}
						);
					},
				}
			);
		}
		else 
		{
			mutate(
				{
					name: form_data.name,
					password: form_data.password,
				},
				{ 
					onSuccess: () => {
						window.location.reload();
						onClose();
					}
				}
			);
		}
    };

    return (
        <Modal isOpen onClose={onClose} title={title}>

            <h2 className="mb-4 text-center text-xl">{title}</h2>

			{errorMessage && (<p role="alert" className="bg-error p-1 mb-4 text-xs w-60 m-auto rounded text-center">{errorMessage}</p>)}

            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">
                <LabelInput
					name="name"
					txt_label={t('auth.pseudo')}
					type="text"
					class_css="lbl-input"
					css_input="input-yellow"
					required={true}
					maxLength={30}
					pattern="[A-Za-z0-9_\-]+"
				/>
                {!isLogin && (
                    <LabelInput name="email" txt_label={t('auth.email')} type="email" class_css="lbl-input" css_input="input-yellow" required={true} maxLength={254}/>
                )}
                <LabelInput name="password" txt_label={t('auth.password')} type="password" class_css="lbl-input" css_input="input-yellow" required={true} minLength={8}/>
                {!isLogin && (
                    <LabelInput name="password2" txt_label={t('auth.confirmPassword')} type="password" class_css="lbl-input" css_input="input-yellow" required={true} minLength={8}/>
                )}

                <LinkButton
                    type="submit"
                    label={isLogin ? t('auth.btnLogin') : t('auth.btnSignin')}
                    class_css="btn btn-blue mt-2"
                />
            </form>

            <p className="mt-4 text-center text-xs">
                {isLogin ? t('auth.notRegistered') : t('auth.alreadyRegistered')}
                <LinkButton
                    label={isLogin ? t('auth.registerTitle') : t('auth.loginTitle')}
                    onclick={() => onSwitch(isLogin ? 'register' : 'login')}
                    class_css="underline text-yell2"
                />
            </p>
        </Modal>
    );
};

export default AuthModal;
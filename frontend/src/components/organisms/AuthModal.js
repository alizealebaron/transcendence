/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AuthModal.js                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 15:34:34 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 17:39:43 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Modal from '../molecules/Modal';
import LabelInput from '../molecules/LabelInput';
import LinkButton from '../atoms/LinkButton';

import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : 'login' | 'register' | null (null = modal fermée)
** onClose  : ferme la modal
** onSwitch : change de mode sans fermer la modal ('login' <-> 'register')
*/


const AuthModal = ({ mode, onClose, onSwitch }) => {

    const { t } = useTranslation();

    if (!mode) return null;

    const isLogin = mode === 'login';
    const title = isLogin ? t('auth.loginTitle') : t('auth.registerTitle');

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        // TODO : appel au service d'authentification (src/services)
        console.log(mode, data);
    };

    return (
        <Modal isOpen onClose={onClose} title={title}>
            <h2 className="mb-4 text-center text-xl">{title}</h2>

            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-3">
                {!isLogin && (
                    <LabelInput name="pseudo" txt_label={t('auth.pseudo')} type="text" class_css="lbl-input" css_input="input-yellow"/>
                )}
                <LabelInput name="email" txt_label={t('auth.email')} type="email" class_css="lbl-input" css_input="input-yellow"/>
                <LabelInput name="mdp" txt_label={t('auth.password')} type="password" class_css="lbl-input" css_input="input-yellow"/>
                {!isLogin && (
                    <LabelInput name="mdp1" txt_label={t('auth.confirmPassword')} type="password" class_css="lbl-input" css_input="input-yellow"/>
                )}

                <LinkButton
                    type="submit"
                    label={isLogin ? t('auth.btnLogin') : t('auth.btnSignin')}
                    class_css="btn btn-blue mt-2"
                />
            </form>

            <p className="mt-4 text-center text-sm">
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
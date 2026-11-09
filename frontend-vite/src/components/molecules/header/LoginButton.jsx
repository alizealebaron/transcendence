/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LoginButton.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 11:28:16 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 17:34:23 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import LinkButton from '../../atoms/button/LinkButton';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const LoginButton = ({class_css, onLogin, onRegister}) => {

    const { t } = useTranslation();
    
    return (
        <div className={class_css}>
            <LinkButton label={t('header.login')} onclick={onLogin} class_css="btn btn-blue"/>
            <LinkButton label={t('header.register')} onclick={onRegister} class_css="btn btn-blue hidden sm:block"/>
        </div>
    );
};
 
export default LoginButton;
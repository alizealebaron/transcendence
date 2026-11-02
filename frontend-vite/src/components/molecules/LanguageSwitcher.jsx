/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LanguageSwitcher.js                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 17:11:13 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 17:44:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const LanguageSwitcher = ({class_css, setter}) => {

    const { i18n } = useTranslation();

	const changeLanguage = (e) => {
		i18n.changeLanguage(e.target.value)
		setter(e.target.value)
	}

    return (
        <select
            value={i18n.resolvedLanguage}
            onChange={(e) => changeLanguage(e)}
            aria-label="Language"
			className={class_css}
        >
            <option value="fr">Français</option>
            <option value="en">English</option>
            <option value="de">Deutsch</option>
            <option value="es">Español</option>
            <option value="zu">IsiZulu</option>
        </select>
    );

};

export default LanguageSwitcher;
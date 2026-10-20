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

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();
    return (
        <select
            value={i18n.resolvedLanguage}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            aria-label="Language"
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
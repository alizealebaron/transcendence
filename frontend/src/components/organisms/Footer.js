/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Footer.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 14:47:16 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 17:32:04 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="flex flex-col sm:flex-row justify-between items-center gap-3 px-2 py-2 bg-blue1 text-whit1">
            <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ' className="text-xs sm:text-sm">{t('footer.disclaimer')}</a>
            <div className="flex flex-col text-xs sm:text-sm sm:flex-row items-center gap-2 sm:gap-10 underline">
                <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'>{t('footer.credit')}</a>
                <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'>{t('footer.policy')}</a>
                <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'>{t('footer.terms')}</a>
            </div>
        </footer>
    );
};

export default Footer;
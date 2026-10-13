/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Navigation.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:33:05 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 17:32:04 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import LinkButton from '../atoms/LinkButton';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const Navigation = () => {
    const { t } = useTranslation();
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <LinkButton label={t('navigation.leaderboard')} class_css="big-btn btn-blue" onclick={() => window.location.href='/leaderboard'}/>
            <LinkButton label={t('navigation.searchUser')}  class_css="big-btn btn-blue" />
            <LinkButton label={t('navigation.spectate')} class_css="big-btn btn-blue"/>
            <LinkButton label={t('navigation.teambuilder')} class_css="big-btn btn-blue" onclick={() => window.location.href='/teambuild'}/>
        </div>
    );
};
 
export default Navigation;
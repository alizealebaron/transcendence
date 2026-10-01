/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Navigation.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:33:05 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 16:01:07 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import LinkButton from '../atoms/LinkButton';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const Navigation = () => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <LinkButton label="Leaderboard" class_css="big-btn btn-blue"/>
        <LinkButton label="Search User" class_css="big-btn btn-blue"/>
        <LinkButton label="Spectate" class_css="big-btn btn-blue"/>
        <LinkButton label="Teambuilder" class_css="big-btn btn-blue"/>
    </div>
);
 
export default Navigation;
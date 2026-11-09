/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TitleMolecules.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 11:28:16 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 13:59:10 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import SiteLogo from '../../atoms/image/SiteLogo';
import Title from '../../atoms/text/Title';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const TitleMolecules = ({class_css}) => (
    <div className={class_css}>
        <SiteLogo class_css="w-10"/>
        <Title class_css="font-stormgust text-4xl text-whit1 hidden sm:block"/>
    </div>
);
 
export default TitleMolecules;
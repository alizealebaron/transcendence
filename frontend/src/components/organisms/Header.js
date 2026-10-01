/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Header.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:02:26 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 17:19:41 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import LoginButton from '../molecules/LoginButton';
import TitleMolecules from '../molecules/TitleMolecules';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Header = () => (
    <header className="flex justify-between items-center px-2 py-3 bg-blue1">
        <a href="/"><TitleMolecules class_css="flex items-center gap-3"/></a>
        <LoginButton class_css="flex items-center gap-3"/>
    </header>
);
 
export default Header;
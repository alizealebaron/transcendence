/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BurgerMenu.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/17 11:14:13 by alebaron        #+#    #+#              */
/* Updated: 2026/10/17 12:34:19 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { Squash as Hamburger } from 'hamburger-react'
import React from 'react';
import '../atoms.css';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const BurgerMenu = ({class_css, color, isOpen, setIsOpen}) => {
    return <div className={class_css}><Hamburger toggled={isOpen} toggle={setIsOpen} color={color} aria-label="Ouvrir le menu"/></div>
};

export default BurgerMenu;

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LoginButton.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 11:28:16 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 15:54:05 by alebaron        ###   ########.fr       */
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

const LoginButton = ({class_css}) => (
    <div className={class_css}>
        <LinkButton label="Login" class_css="btn btn-blue"/>
        <LinkButton label="Sign In" class_css="btn btn-blue hidden sm:block"/>
    </div>
);
 
export default LoginButton;
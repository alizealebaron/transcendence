/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* EcureuilNavigation.js                             :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:30:45 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 16:48:52 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */


/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Navigation from '../molecules/Navigation';
/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const backgroundFiles = require.context(
    '../../assets/background',
    false,
    /\.(jpe?g|png|webp)$/i
);

const wallpapers = backgroundFiles.keys().map(backgroundFiles);


const EcureuilNavigation = () => (
    <div className="flex items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat"
         style={{ backgroundImage: `url(${wallpapers[Math.floor(Math.random() * wallpapers.length)]})` }}>
        <Navigation/>
    </div>
);
 
export default EcureuilNavigation;
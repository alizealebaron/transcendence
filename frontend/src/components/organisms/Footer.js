/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Footer.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 14:47:16 by alebaron        #+#    #+#              */
/* Updated: 2026/10/01 16:43:04 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Footer = () => (
    <footer className="flex flex-col sm:flex-row justify-between items-center gap-3 px-2 py-2 bg-blue1 text-whit1">
        <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ' className="text-xs sm:text-sm">Ft_showdown© Aucun droit réservé</a>
        <div className="flex flex-col text-xs sm:text-sm sm:flex-row items-center gap-2 sm:gap-10 underline">
            <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'>Credits</a>
            <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'>Privacy Police</a>
            <a href='https://www.youtube.com/watch?v=dQw4w9WgXcQ'>Terms of service</a>
        </div>
    </footer>
);
 
export default Footer;
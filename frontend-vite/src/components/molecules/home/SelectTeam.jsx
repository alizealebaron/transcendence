/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SelectTeam.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 16:15:35 by alebaron        #+#    #+#              */
/* Updated: 2026/10/20 17:32:38 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';
import Image from '../../atoms/image/Image';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SelectTeam = ({class_css, name, txt_label, placeholder, type, css_input}) => (
    <div className="border-2 rounded border-blue1 h-10">
        A venir...
    </div>
);

export default SelectTeam;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LinkButton.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/09/30 16:23:29 by alebaron        #+#    #+#              */
/* Updated: 2026/10/17 14:47:23 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import './atoms.css';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const LinkButton = ({label, onclick, class_css, type = 'button', ariaLabel}) => {
	return (
		<button type={type} onClick={onclick} className={class_css} aria-label={ariaLabel}>
			{label}
		</button>
	);
};

export default LinkButton;
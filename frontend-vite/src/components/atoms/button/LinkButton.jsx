/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LinkButton.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/09/30 16:23:29 by alebaron        #+#    #+#              */
/* Updated: 2026/11/07 14:27:16 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const LinkButton = ({label, onclick, class_css, type = 'button', ariaLabel, disabled = false}) => {
	return (
		<button type={type} onClick={onclick} className={class_css} aria-label={ariaLabel} disabled={disabled}>
			{label}
		</button>
	);
};

export default LinkButton;
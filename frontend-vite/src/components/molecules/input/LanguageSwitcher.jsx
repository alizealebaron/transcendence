/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* LanguageSwitcher.jsx                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 17:11:13 by alebaron        #+#    #+#              */
/* Updated: 2026/11/03 15:19:18 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const LanguageSwitcher = ({ class_css, value, onChange }) => {

	return (
		<select
			value={value}
			onChange={(e) => onChange(e.target.value)}
			aria-label="Language"
			className={class_css}
		>
			<option value="fr">Français</option>
			<option value="en">English</option>
			<option value="de">Deutsch</option>
			<option value="es">Español</option>
			<option value="zu">IsiZulu</option>
		</select>
	);

};

export default LanguageSwitcher;
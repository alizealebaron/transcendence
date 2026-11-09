/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ChangeImageButton.jsx                             :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/03 09:19:01 by alebaron        #+#    #+#              */
/* Updated: 2026/11/03 14:33:34 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';

import React from 'react';

import LinkButton from '../../atoms/button/LinkButton';
import { FaPencilAlt } from "react-icons/fa";

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const ChangeImageButton = ({ onChange, name, inputRef, ariaLabel }) => {
	return (
		<label
			htmlFor={name}
			aria-label={ariaLabel}
			className="btn-potiron btn-whit-yell absolute bottom-0 right-0 flex items-center justify-center cursor-pointer"
		>
			<FaPencilAlt />
			<input
				id={name}
				ref={inputRef}
				type="file"
				name={name}
				accept="image/png,image/jpeg,image/webp"
				className="sr-only"
				onChange={onChange}
			/>
		</label>
	);
};

export default ChangeImageButton;
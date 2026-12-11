/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* GenderSelect.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 17:00:47 by alebaron        #+#    #+#              */
/* Updated: 2026/11/27 12:11:31 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import LinkButton from '../../atoms/button/LinkButton';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const GenderSelect = ({gender, actual_gender, handleChange}) => {

	return (
		<div className='flex items-center gap-2'>
			{gender.map((gen) => (
				<LinkButton 
					key={gen}
					label={gen}
					onclick={() => handleChange(gen)}
					type='button'
					ariaLabel="Change gender button"
					class_css={`text-xs border p-1 border-blue1 bg-blue2 ${gender.length > 1 ? "cursor-pointer" : ""} rounded ${gen == actual_gender ? "opacity-100" : "opacity-70"}`}
				/>
			))}
		</div>
	);
};

export default GenderSelect;
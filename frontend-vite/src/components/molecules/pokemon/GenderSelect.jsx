/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* GenderSelect.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 17:00:47 by alebaron        #+#    #+#              */
/* Updated: 2026/11/26 17:16:19 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import { capitalizeFirst } from '../../../utils/utils';
import { useTranslation } from 'react-i18next';
import LinkButton from '../../atoms/button/LinkButton';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const GenderSelect = ({gender, handleChange}) => {

	return (
		<div>
			{gender.map((gen) => (
				<LinkButton 
					key={gen}
					label={gen}
					onclick={() => handleChange(gen)}
					type='button'
					ariaLabel="Change gender button"
					class_css="border p-1 border-blue1 rounded"
				/>
			))}
		</div>
	);
};

export default GenderSelect;
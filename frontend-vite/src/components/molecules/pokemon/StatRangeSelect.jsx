/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* StatRangeSelect.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/25 14:26:53 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 16:15:03 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import Text from '../../atoms/text/Text';
import Label from '../../atoms/text/Label';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

const MIN = 0;
const MAX = 32;

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const StatRangeSelect = ({ stat_name, stat_value, setStatValue }) => {
	const handleChange = (e) => {
		const n = Number(e.target.value);
		setStatValue(Math.min(MAX, Math.max(MIN, n)));
	};

	return (
		<div className="flex items-center gap-4 py-2">
	
			<label htmlFor={stat_name} className="w-20 text-whit1">
				{stat_name}
			</label>

			<input
				type="range"
				id={stat_name}
				min={MIN}
				max={MAX}
				value={stat_value}
				onChange={handleChange}
				className="flex-1 h-1.5 appearance-none rounded-full bg-blue2 cursor-pointer
					[&::-webkit-slider-thumb]:appearance-none
					[&::-webkit-slider-thumb]:h-5
					[&::-webkit-slider-thumb]:w-5
					[&::-webkit-slider-thumb]:rounded-full
					[&::-webkit-slider-thumb]:bg-white
					[&::-moz-range-thumb]:h-5
					[&::-moz-range-thumb]:w-5
					[&::-moz-range-thumb]:rounded-full
					[&::-moz-range-thumb]:border-0
					[&::-moz-range-thumb]:bg-white"/>

			<input
				type="number"
				min={MIN}
				max={MAX}
				value={stat_value}
				onChange={handleChange}
				className="w-16 rounded-lg border-2 border-yell3 bg-blue3 px-2 py-1
					text-center text-sm text-white"
			/>
		</div>
	);
};

export default StatRangeSelect;
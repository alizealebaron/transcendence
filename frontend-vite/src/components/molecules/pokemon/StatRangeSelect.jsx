/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* StatRangeSelect.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/25 14:26:53 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 16:50:36 by alebaron        ###   ########.fr       */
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
	
	const pct = ((stat_value - MIN) / (MAX - MIN)) * 100;

	// Compense la largeur du thumb (w-5 = 20px) pour que le remplissage
	// s'arrête au centre du curseur et pas à côté
	// Les navigateurs comme chrome peuvent pas gérer le remplissage de la barre donc on est obligé de faire comme ça
	// Y'a aussi safari mais on s'en fout de lui
	// C'est assez moche tbh et les calculs sont chiants à trouver
	const THUMB = 20;
	const fill = `calc(${pct}% + ${(0.5 - pct / 100) * THUMB}px)`;

	return (
		<div className="flex items-center gap-4 py-2">
	
			<label htmlFor={stat_name} className="w-20 text-whit1">
				{stat_name}
			</label>

			{/* Tema la taille de l'input, c'est bad long on dirait un lundi */}
			<input
				type="range"
				id={stat_name}
				min={MIN}
				max={MAX}
				value={stat_value}
				onChange={handleChange}
				style={{ '--fill': fill }}
				className="flex-1 h-1.5 appearance-none rounded-full cursor-pointer
					bg-[linear-gradient(to_right,theme(colors.blue1)_var(--fill),theme(colors.blue3)_var(--fill))]
					[&::-webkit-slider-thumb]:appearance-none
					[&::-webkit-slider-thumb]:h-5
					[&::-webkit-slider-thumb]:w-5
					[&::-webkit-slider-thumb]:rounded-full
					[&::-webkit-slider-thumb]:bg-white
					[&::-moz-range-thumb]:h-5
					[&::-moz-range-thumb]:w-5
					[&::-moz-range-thumb]:rounded-full
					[&::-moz-range-thumb]:border-0
					[&::-moz-range-thumb]:bg-white"
			/>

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
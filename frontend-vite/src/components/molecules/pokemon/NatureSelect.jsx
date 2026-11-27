/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* NatureSelect.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 10:57:05 by alebaron        #+#    #+#              */
/* Updated: 2026/11/27 13:32:29 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import { capitalizeFirst } from '../../../utils/utils';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const NatureSelect = ({nature_selected, onChange, lst_nature}) => {

	// Fonction de changement de valeur
	const handleChange = (e) => {

		// e.target.value est toujours une string : on compare en string
		const nature = lst_nature.find(
			(n) => String(n.nat_id) === e.target.value
		);

		// Ca devrait jamais arriver normalement, mais bon, sait-on jamais
		if (!nature) return;
		
		// On change la nature de notre poke
		onChange( nature.nat_id, nature.nat_name );
	};

	return (
		<select
			value={nature_selected}
			onChange={handleChange}
			aria-label="Nature switch"
			className="abi_line w-full"
		>
			{lst_nature.map((nature) => (
				<option value={nature.nat_id} key={nature.nat_id}>
					{capitalizeFirst(nature.nat_name)} {printStat(nature)}
				</option>
			))}
		</select>
	);
};

export default NatureSelect;

/* +---------------------------------------------------------------------+ */
/* |                           Sous fonctions                            | */
/* +---------------------------------------------------------------------+ */

const printStat = (nature) => {
	if (nature.nat_up == null) return "";

	const str = `(+${capitalizeFirst(nature.nat_up)}, -${capitalizeFirst(nature.nat_down)})`;

	return str
		.replaceAll("Special-attack", "Sp. Atk")
		.replaceAll("Special-defense", "Sp. Def");
};
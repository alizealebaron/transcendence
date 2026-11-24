/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* NatureSelect.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 10:57:05 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 12:23:54 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import { useGetAllNatures } from '../../../hooks/api/useNature';
import { useTranslation } from 'react-i18next';
import { capitalizeFirst } from '../../../utils/utils';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const NatureSelect = ({nature_selected, onChange}) => {
	
	// Récupération des données
	const { data, error, isPending } = useGetAllNatures();
	const { t } = useTranslation();

	// Traitement du loading
	if (isPending) { return (<div className='abi_line'>{t('common.loading')}</div>) }
	if (error) { return (<div className='abi_line'>{t('common.error')}</div>) }

	// Fonction de changement de valeur
	const handleChange = (e) => {

		// e.target.value est toujours une string : on compare en string
		const nature = data.natList.find(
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
			{data.natList.map((nature) => (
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
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonName.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 13:42:38 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 14:29:42 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';

import PokemonImage from '../../atoms/image/PokemonImage';
import Text from '../../atoms/text/Text';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PokemonName = ({pkm_num, pkm_name, class_css}) => (
	<div className={class_css}>
		<PokemonImage num_pkm={pkm_num} class_css="w-10"/>
		<Text text={pkm_name} class_css="text-xs"/>
	</div>
);

export default PokemonName;
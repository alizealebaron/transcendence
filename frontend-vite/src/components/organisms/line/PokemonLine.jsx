/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonLine.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 14:31:02 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 17:02:08 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import PokemonName from '../../molecules/pokemon/PokemonName';
import TypeBadge from '../../atoms/text/TypeBadge';
import { capitalizeFirst } from '../../../utils/utils';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const PokemonLine = ({pokemon}) => {

    const types = pokemon.types.map(t => t.type.type_name);

	return (
		<div className="w-full bg-blue4 text-whit1 p-2 rounded flex items-center justify-between my-1">
			<PokemonName pkm_name={capitalizeFirst(pokemon.pkm_name)} pkm_num={pokemon.pkm_id} class_css="pkm_name"/>
            <div className='flex flex-nowrap items-center justify-center gap-1 sm:gap-2 mt-1 max-w-full'>
				{types.map(name => <TypeBadge key={name} type={name} class_css="type_badge-little"/>)}
			</div>
		</div>
	);

};

export default PokemonLine;

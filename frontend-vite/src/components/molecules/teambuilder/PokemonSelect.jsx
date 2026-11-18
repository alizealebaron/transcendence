/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonSelect.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 11:21:02 by alebaron        #+#    #+#              */
/* Updated: 2026/11/18 16:57:36 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';

import Text from '../../atoms/text/Text';
import TypeBadge from '../../atoms/text/TypeBadge';
import PokemonImage from '../../atoms/image/PokemonImage';
import ObjectImage from '../../atoms/image/ObjectImage';

import { FaCirclePlus } from "react-icons/fa6";

import { capitalizeFirst } from '../../../utils/utils'

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const UndefinedInfo = () => {

	return (
		<div className='pokemon_card flex justify-center items-center min-h-28'>
			<FaCirclePlus />
		</div>
	);
}

const PokemonInfo = (pkm) => {
	
	pkm = pkm.pkm;
	return (
		<div className='pokemon_card grid grid-cols-1 place-items-center '>
			<div className="relative w-fit">
				<PokemonImage num_pkm={pkm.pkm_id} side="front" />
				{pkm.obj_name && (
					<ObjectImage
						obj_name={pkm.obj_name}
						class_css="absolute bottom-0 right-0"
					/>
				)}
			</div>
			<Text text={capitalizeFirst(pkm.pkm_name)} class_css="font-bold"/>
			<div className='flex items-center gap-2 mt-1'>
				<TypeBadge type={pkm.types[0]} />
				{pkm.types[1] && (<TypeBadge type={pkm.types[1]} />)}
			</div>
		</div>
	);
}

const PokemonSelect = ({class_css, pkm}) => {
	return pkm ? <PokemonInfo pkm={pkm}/> : <UndefinedInfo />;
};
 
export default PokemonSelect;
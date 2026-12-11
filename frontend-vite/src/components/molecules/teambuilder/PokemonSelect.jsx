/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonSelect.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 11:21:02 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 15:47:43 by alebaron        ###   ########.fr       */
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
import LinkButton from '../../atoms/button/LinkButton';

import { FaCirclePlus } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

import { capitalizeAndSpace, capitalizeFirst } from '../../../utils/utils'

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const UndefinedInfo = ({showTable}) => {

	return (
		<div className='pokemon_card flex justify-center items-center min-h-28' onClick={() => showTable()}>
			<FaCirclePlus />
		</div>
	);
}

const PokemonInfo = ({pkm, index, removePokemon, showPkmInfo}) => {

	return (
		<div className='pokemon_card grid grid-cols-1 place-items-center' onClick={() => showPkmInfo(index)}>
			<LinkButton
				label={<RxCross2 />}
				ariaLabel="Fermer"
				class_css="close_cross"
				onclick={(e) => {
					e.stopPropagation();
					removePokemon(index);
				}}
			/>
			<div className="relative w-fit">
				<PokemonImage num_pkm={pkm.pkm_id} side="front" />
				{pkm.obj_name && (
					<ObjectImage
						obj_name={pkm.obj_name}
						class_css="absolute bottom-0 right-0"
					/>
				)}
			</div>
			<Text text={capitalizeAndSpace(pkm.pkm_name)} class_css="font-bold"/>
			<div className='flex flex-nowrap items-center justify-center gap-1 sm:gap-2 mt-1 max-w-full'>
				<TypeBadge type={pkm.types[0]} class_css="type_badge_little"/>
				{pkm.types[1] && (<TypeBadge type={pkm.types[1]} class_css="type_badge_little"/>)}
			</div>
		</div>
	);
}

const PokemonSelect = ({pkm, index, removePokemon, showTable, showPkmInfo}) => {
	return (pkm ? <PokemonInfo pkm={pkm} index={index} removePokemon={removePokemon} showPkmInfo={showPkmInfo}/> : <UndefinedInfo showTable={showTable}/>);
};
 
export default PokemonSelect;
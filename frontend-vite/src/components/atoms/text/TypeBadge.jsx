/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TypeBadge.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 14:57:58 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 13:44:54 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';
import { capitalizeFirst } from '../../../utils/utils'
import Text from './Text';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const TYPE_BG = {
	bug:      'bg-badge-bug',
	dark:     'bg-badge-dark',
	dragon:   'bg-badge-dragon',
	electric: 'bg-badge-electric',
	fairy:    'bg-badge-fairy',
	fighting: 'bg-badge-fighting',
	fire:     'bg-badge-fire',
	flying:   'bg-badge-flying',
	ghost:    'bg-badge-ghost',
	grass:    'bg-badge-grass',
	ground:   'bg-badge-ground',
	ice:      'bg-badge-ice',
	normal:   'bg-badge-normal',
	poison:   'bg-badge-poison',
	psychic:  'bg-badge-psychic',
	rock:     'bg-badge-rock',
	steel:    'bg-badge-steel',
	water:    'bg-badge-water',
};

const TypeBadge = ({ type, class_css }) => {

	const bg = TYPE_BG[type?.toLowerCase()] ?? 'bg-blue3';

	return (
		<span className={`${bg} ${class_css} inline-block px-1.5 py-0.5 text-[10px] sm:px-3 sm:py-1 sm:text-base rounded text-blue0 font-bold whitespace-nowrap`}>
			<Text text={capitalizeFirst(type)} />
		</span>
		// <span className={`bg-gradient-to-r ${type}-grad px-3 py-1 rounded text-white font-bold`}>
		//     <Text text={capitalizeFirst(type)} />
		// </span>
	);
};

export default TypeBadge;
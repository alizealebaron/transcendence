/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AnimatedPokemonImage.jsx                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 13:52:58 by alebaron        #+#    #+#              */
/* Updated: 2026/11/23 14:23:32 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState } from 'react';
import '../atoms.css';
import PokemonImage from './PokemonImage';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const url = 'https://play.pokemonshowdown.com/sprites/ani/';

// class_css s'applique au CONTENEUR (taille fixe), pas à l'image
const AnimatedPokemonImage = ({ class_css = "w-40 h-40", pkm_name, fallback_num }) => {

	const [failed, setFailed] = useState(false);

    // Hardcode tout moche parceque urshifu pu des pieds
    if (pkm_name == "urshifu-rapid-strike") { pkm_name = "urshifu-rapidstrike"}
    if (pkm_name == "urshifu-single-strike") { pkm_name = "urshifu"}

	if (failed && fallback_num) {
		return (
			<div className={`flex items-end justify-center ${class_css}`}>
				<PokemonImage num_pkm={fallback_num} class_css="max-w-full max-h-full object-contain" />
			</div>
		);
	}

	return (
		<div className={`flex items-end justify-center ${class_css}`}>
			<img
				src={`${url}${pkm_name}.gif`}
				alt={`Image Pokemon animée ${pkm_name}`}
				onError={() => setFailed(true)}
				className="max-w-full max-h-full w-auto h-auto object-contain [image-rendering:pixelated]"
			/>
		</div>
	);
};
 
export default AnimatedPokemonImage;
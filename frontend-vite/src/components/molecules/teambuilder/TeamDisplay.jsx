/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeamDisplay.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 17:02:52 by alebaron        #+#    #+#              */
/* Updated: 2026/11/10 17:04:38 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import PokemonImage from '../../atoms/image/PokemonImage';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const TeamDisplay = ({class_css, lst_num_pkm}) => {

    const { t } = useTranslation();
    
    return (
        lst_num_pkm.length > 0 ? (
			<div className={class_css}>
				{lst_num_pkm.map((pokemon) => (
					<PokemonImage
						key={pokemon.pkm_id}
						num_pkm={pokemon.pkm_id}
						side="front"
						class_css={"w-30"}
					/>
				))}
			</div>
		) : (
			<p className='text-center'>{t("teambuilder.team.empty")}</p>
		)
    );
};
 
export default TeamDisplay;
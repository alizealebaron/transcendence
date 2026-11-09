/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeamDisplay.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 17:02:52 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 17:51:14 by alebaron        ###   ########.fr       */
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
        <div className={class_css}>
            {lst_num_pkm.length > 0 ? (
				lst_num_pkm.map((numPkm) => (
					<PokemonImage
						key={numPkm}
                        num_pkm={numPkm}
						side="front"
						class_css={"w-30"}
					/>
				))
			) : (
				<p>{t("teambuilder.team.empty")}</p>
			)}
        </div>
    );
};
 
export default TeamDisplay;
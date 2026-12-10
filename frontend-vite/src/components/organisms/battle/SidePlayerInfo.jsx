/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SidePlayerInfo.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/04 16:43:33 by alebaron        #+#    #+#              */
/* Updated: 2026/12/04 16:45:02 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useId } from 'react';
import Text from '../../atoms/text/Text';
import you_trainer from "../../../assets/trainer/zinnia.png";
import opp_trainer from "../../../assets/trainer/adaman.png";
import Image from '../../atoms/image/Image';
import PokemonImage from '../../atoms/image/PokemonImage';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SidePlayerInfo = ({user_name, is_user, team}) => {

	return (
		<div className="bg-blue1/60 min-h-full w-[18%] flex items-center justify-center">
			<div className='grid grid-cols-1 gap-5 place-items-center'>
				<Text text={user_name} class_css={"text-center text-xs md:text-lg"}/>
				<Image img={is_user ? you_trainer : opp_trainer}/>
				<div className='grid grid-cols-3'>
					{team.map((pkm) => (
						<PokemonImage
							key={pkm.pkm_index ?? pkm.pkm_id}
							num_pkm={pkm.pkm_id}
							pkm_name={pkm.pkm_name}
							class_css={`w-15 ${pkm.pkm_fainted ? "opacity-30 grayscale" : ""}`}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default SidePlayerInfo;
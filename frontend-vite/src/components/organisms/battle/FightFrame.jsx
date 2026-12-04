/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   FightFrame.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 12:28:11 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:28:00 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React from 'react';

// Component
import Image from '../../atoms/image/Image';
import SidePlayerInfo from './SidePlayerInfo';
import PokemonImage from '../../atoms/image/PokemonImage';

// Image
import bg from "../../../assets/battle/background/battle-default.png";
import platform from "../../../assets/battle/platform/default.png";
import platform_opp from "../../../assets/battle/platform/default_opp.png";

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const FightFrame = ({user, opponent, user_team, opp_team}) => {


	return (
		<div className="flex-1 flex bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${bg})` }}>

			<SidePlayerInfo user_name={user} is_user={true} team={user_team}/>

			<div className='relative w-[64%] overflow-hidden'>
				{/* Plateforme adverse : en haut à droite */}
				<div className="absolute top-[40%] right-[2%] w-[45%]">
					<img
						src={platform_opp}
						alt=""
						className="w-full h-auto [image-rendering:pixelated]"
					/>
					{/* Pokemon, de face */}
					<div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[60%]">
						<PokemonImage num_pkm={150} class_css={"w-full h-auto [image-rendering:pixelated]"}/>
					</div>
				</div>

				{/* Plateforme du joueur : en bas à gauche */}
				<div className="absolute bottom-0 left-[2%] w-[55%]">
					<img
						src={platform}
						alt=""
						className="w-full h-auto [image-rendering:pixelated]"
					/>
					{/* Pokemon, de dos */}
					<div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[25%] w-[60%]">
						<PokemonImage num_pkm={3} side="back" class_css={"w-full h-auto [image-rendering:pixelated]"}/>
					</div>
				</div>
			</div>

			<SidePlayerInfo user_name={opponent} is_user={false} team={opp_team}/>
		
		</div>
	);

};

export default FightFrame;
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

// Image
import bg from "../../../assets/battle/background/battle-default.png";
import platform from "../../../assets/battle/platform/default.png";
import platform_opp from "../../../assets/battle/platform/default_opp.png";
import SidePlayerInfo from './SidePlayerInfo';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const FightFrame = ({user, opponent, user_team, opp_team}) => {

    return (
        <div className="flex-1 flex bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${bg})` }}>

			<SidePlayerInfo user={user}/>

			<div className='relative w-[64%] overflow-hidden'>
				{/* Plateforme adverse : en haut à droite */}
                <div className="absolute top-[40%] right-[2%] w-[45%]">
                    <img
                        src={platform_opp}
                        alt=""
                        className="w-full h-auto [image-rendering:pixelated]"
                    />
                </div>

                {/* Plateforme du joueur : en bas à gauche */}
                <div className="absolute bottom-0 left-[2%] w-[55%]">
                    <img
                        src={platform}
                        alt=""
                        className="w-full h-auto [image-rendering:pixelated]"
                    />
                </div>
			</div>

			<SidePlayerInfo user={opponent}/>
		
        </div>
    );

};

export default FightFrame;
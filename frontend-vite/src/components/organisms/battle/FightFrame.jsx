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
import StatusBadge from '../../atoms/text/StatusBadge';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

// Petit bloc nom + barre de PV, au-dessus d'un pokémon actif
const HpBar = ({pkm, class_css}) => {

	if (!pkm) return null;

	const percent = Math.max(0, Math.min(100, pkm.pkm_hp_percent ?? 0));
	const color = percent > 50 ? "bg-green-500" : percent > 20 ? "bg-yellow-400" : "bg-red-500";

	return (
		<div className={`absolute bg-blue1 text-whit1 rounded px-2 py-1 text-xs w-[40%] ${class_css}`}>
			<div className="flex justify-between">
				<span className="capitalize">{pkm.pkm_name}</span>
				{pkm.pkm_status && <StatusBadge status={pkm.pkm_status}/>}
			</div>
			<div className="h-2 bg-black/50 rounded overflow-hidden mt-1">
				<div className={`h-full ${color} transition-all duration-500`} style={{ width: `${percent}%` }}/>
			</div>
			<div className="text-right">{Math.round(percent)}%</div>
		</div>
	);

};

// user_active / opp_active : les pokémons actuellement sur le terrain (format pkm_*), ou null
const FightFrame = ({user, opponent, user_team, opp_team, user_active, opp_active}) => {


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
					{opp_active && !opp_active.pkm_fainted && (
						<div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[60%]">
							<PokemonImage num_pkm={opp_active.pkm_id} pkm_name={opp_active.pkm_name} class_css={"w-full h-auto [image-rendering:pixelated]"}/>
						</div>
					)}
				</div>

				<HpBar pkm={opp_active} class_css="top-[8%] left-[4%]"/>
				<HpBar pkm={user_active} class_css="bottom-[8%] right-[4%]"/>

				{/* Plateforme du joueur : en bas à gauche */}
				<div className="absolute bottom-0 left-[2%] w-[55%]">
					<img
						src={platform}
						alt=""
						className="w-full h-auto [image-rendering:pixelated]"
					/>
					{/* Pokemon, de dos */}
					{user_active && !user_active.pkm_fainted && (
						<div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[25%] w-[60%]">
							<PokemonImage num_pkm={user_active.pkm_id} pkm_name={user_active.pkm_name} side="back" class_css={"w-full h-auto [image-rendering:pixelated]"}/>
						</div>
					)}
				</div>
			</div>

			<SidePlayerInfo user_name={opponent} is_user={false} team={opp_team}/>
		
		</div>
	);

};

export default FightFrame;
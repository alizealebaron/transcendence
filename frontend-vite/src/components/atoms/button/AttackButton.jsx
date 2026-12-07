/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   AttackButton.jsx                                   :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 12:38:55 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:04:05 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useId } from 'react';
import '../atoms.css';
import Text from '../text/Text';
import { capitalizeWordsAndSpace } from '../../../utils/utils';
import { Tooltip } from 'react-tooltip';
import TypeBadge from '../text/TypeBadge';
import MoveTypeImage from '../image/MoveTypeImage';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

const TYPE_BG = {
	bug: 'bg-bug',
	dark: 'bg-dark',
	dragon: 'bg-dragon',
	electric: 'bg-electric',
	fairy: 'bg-fairy',
	fighting: 'bg-fighting',
	fire: 'bg-fire',
	flying: 'bg-flying',
	ghost: 'bg-ghost',
	grass: 'bg-grass',
	ground: 'bg-ground',
	ice: 'bg-ice',
	normal: 'bg-normal',
	poison: 'bg-poison',
	psychic: 'bg-psychic',
	rock: 'bg-rock',
	steel: 'bg-steel',
	water: 'bg-water',
};

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const AttackButton = ({attack, onClick, disabled = false}) => {

	const tooltipId = useId();

	// Récupération de la table de traduction
	const { t } = useTranslation();

	return (
		<>
			<div className={`rounded bg-linear-to-br ${attack.atk_type}-grad shadow-2xl p-1`} data-tooltip-id={tooltipId}>
				<button
					onClick={() => onClick(attack)}
					disabled={disabled}
					className={`${TYPE_BG[attack?.atk_type]} text-blue0 rounded p-1 px-2 md:px-5 cursor-pointer enabled:hover:brightness-90 disabled:opacity-40 disabled:cursor-not-allowed w-full h-full md:w-60`}
				>
					<Text text={capitalizeWordsAndSpace(attack.atk_name)} class_css='text-center'/>
					<span className='flex justify-between items-center gap-2 md:gap-5 opacity-80 mt-1'>
						<Text text={capitalizeWordsAndSpace(attack.atk_type)} class_css='text-center text-xs'/>
						<Text text={`${attack.atk_pp_restant}/${attack.atk_pp}`} class_css='text-center text-xs'/>
					</span>
				</button>
			</div>

			<Tooltip id={tooltipId} style={{ backgroundColor: "#000E24"}}>
				<div style={{ display: 'flex', flexDirection: 'column' }}>
					<span className='font-bold text-center'>{capitalizeWordsAndSpace(attack.atk_name)}</span>
					<span className='flex items-center justify-center gap-2 my-1'>
						<TypeBadge type={attack.atk_type} class_css="type_badge_little text-center"/>
						<MoveTypeImage category={attack.atk_category} class_css={"w-10"}/>
					</span>
					<hr className='my-1'/>
					{attack.atk_power != "NULL" && (<span>{t("battle.options.power")}: {attack.atk_power}</span>)}
					{attack.atk_precision != "NULL" && (<span>{t("battle.options.accuracy")}: {attack.atk_precision}</span>)}
					
					{(attack.atk_power != "NULL" || attack.atk_precision != "NULL") && (<hr className='my-1'/>)}
					<span className='text-center'>{attack.atk_description}</span>
				</div>
			</Tooltip>
		</>
	);
};

// const AttackButton = ({attack, onClick}) => {

// 	return (
// 		<button className={`rounded bg-badge-${attack.atk_type} border-${attack.atk_type} p-1 hover:opacity-75`}>
// 			<Text text={capitalizeWordsAndSpace(attack.atk_name)} class_css='text-center'/>
// 			<span className='flex justify-between gap-5'>
// 				<Text text={capitalizeWordsAndSpace(attack.atk_type)} class_css='text-center'/>
// 				<MoveTypeImage category={attack.atk_category} class_css={"w-15 h-5"}/>
// 				<Text text={`${attack.atk_pp_restant}/${attack.atk_pp}`} class_css='text-center'/>
// 			</span>
// 		</button>
// 	);

//     // return (
//     //     <div className={`flex w-[175px] md:w-[200px] h-[70px] md:h-[80px] rounded bg-linear-to-br ${attack?.atk_type}-grad shadow-2xl items-center justify-center p-1`}>
//     //         <div type={"button"} className={`relative w-full h-full ${TYPE_BG[attack?.atk_type]} rounded text-blue1 hover:opacity-70 cursor-pointer`}>
//     //             {/* attack name */}
//     //             <div className='absolute inset-1 md:inset-2 flex items-top justify-center'>
//     //                 <Text text={attack?.atk_name} class_css='text-center text-[15px] md:text-[18px]'/>
//     //             </div>

//     //             {/* attack type */}
//     //             <div className='absolute bottom-1 left-2 text-[13px] md:text-[15px]'>
//     //                 <Text text={attack?.atk_type} class_css=''/>
//     //             </div>

//     //             {/* attack pp */}
//     //             <div className='absolute bottom-1 right-2 text-[13px] md:text-[15px]'>
//     //                 <Text text={attack.atk_pp_restant + '/' + attack.atk_pp} class_css=''/>
//     //             </div>
//     //         </div>
//     //     </div>
//     // );
// };

export default AttackButton;
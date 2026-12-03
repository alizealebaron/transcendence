/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   BattleFrame.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 11:43:15 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:06:08 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React from 'react';

// Hook
import { useTranslation } from 'react-i18next';
import BattleOption from '../organisms/battle/BattleOption';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// === Brute force en attendant la V1 === //

class attack 
{
	constructor(name, type, pp, pp_restant, power, precision, category, description) 
	{
		this.atk_name = name;
		this.atk_type = type;
		this.atk_pp = pp;
		this.atk_pp_restant = pp_restant;
		this.atk_power = power;
		this.atk_precision = precision;
		this.atk_category = category;
		this.atk_description = description;
	}
}

const lst_attacks = [new attack('acrobatics', 'flying'  , '15', '15',   '55',  '100', 'physical' , "Has double power if the user has no held item."), 
				     new attack('sunny-day' , 'fire'    ,  '5',  '4', 'NULL', 'NULL', 'status'   , "Changes the weather to sunny for five turns."),
					 new attack('thunder'   , 'electric', '15', '15',  '110',   '70', 'special'  , "Has a chance to paralyze the target."),
					 new attack('ice-punch' , 'ice'     , '15', '12',   '75',  '100', 'physical' , "Has a chance to freeze the target.")]

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Tout comme la BuilderView, cette entité risque d'être intankable, je vais donc essayer de la commenter le plus possible
const BattleTemplate = () => {

	// === Déclaration des hooks === //
	const { t } = useTranslation();

	// === Déclaration des méthodes de gestion de combat === //

	// Gestion de la pression d'une attaque (choix d'utilisateur)
	const handleClickAttack = (atk) => {
		console.log(`Vous avez cliqué sur l'attaque ${atk.atk_name}`);
	}

	// === Return du component principal === //
	return (
		<div className=" flex flex-col grow w-full md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:grid-rows-[minmax(0,7fr)_minmax(0,3fr)]">

			{/* Bagar div : 70% de large, 60% de haut (colonne de gauche, ligne du haut) */}
			<div className="bg-red-600/30 min-h-[35vh] md:min-h-0 md:col-start-1 md:row-start-1">
				Ecran de bagar
			</div>

			{/* Chat (MIAOU) div : 30% de large, 100% de haut (colonne de droite, sur les 2 lignes) */}
			<div className="bg-pink-600/30 min-h-[20vh] md:min-h-0 md:col-start-2 md:row-start-1 md:row-span-2">
				Ecran de chat
			</div>

			{/* Bouton div : 70% de large, 40% de haut (colonne de gauche, ligne du bas) */}
			<div className="bg-green-600/30 min-h-[30vh] md:min-h-0 md:col-start-1 md:row-start-2">
				<BattleOption lst_attacks={lst_attacks} handleClickAttack={handleClickAttack}/>
			</div>

		</div>
	);

};

export default BattleTemplate;

// const BattleTemplate = () => {
	
// 	const isfinished = false
	
// 	let buttonDiv
	
// 	if (isfinished) {
// 		buttonDiv = (
// 			// leave and rematch buttons
// 			<div className='flex gap-3'>
// 				<LinkButton class_css='btn-whit w-30' label='Back to menu' onclick={() => window.location.href='/'}/>
// 				<LinkButton class_css='btn-whit w-30' label='Rematch'/>
// 			</div>
// 		)
// 	} else {
// 		buttonDiv = (
// 			<div>
// 				{/* attack buttons */}
// 				<div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
// 					<AttackButton attack={charge}/>
// 					<AttackButton attack={surf}/>
// 					<AttackButton attack={thunder}/>
// 					<AttackButton attack={fire_punch}/>
// 				</div>
// 				{/* ff button */}
// 				<LinkButton />
// 			</div>
// 		)
// 	}
	
// 	return (
// 	<div className='flex flex-col items-center justify-top min-h-[89vh] bg-cover bg-center bg-no-repeat pt-5 gap-3'>
// 		{/* fight render */}
// 		<FightFrame />
// 		{buttonDiv}
		
// 		{/* in game chat */}
// 		<Chat />
// 	</div>
// 	);
// };
 
// export default BattleTemplate;
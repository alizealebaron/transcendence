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

class attack {
	constructor(name, type, pp, power, categorie) {
		this.name = name;
		this.type = type;
		this.pp = pp;
		this.power = power;
		this.categorie = categorie;
	}
}

var charge = new attack('charge', 'normal', '20', '40', 'physic')
var surf = new attack('surf', 'water', '10', '60', 'special')
var thunder = new attack('thunder', 'electric', '15', '70', 'special')
var fire_punch = new attack('fire punch', 'fire', '10', '60', 'physic')

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Tout comme la BuilderView, cette entité risque d'être intankable, je vais donc essayer de la commenter le plus possible
const BattleTemplate = () => {

	const { t } = useTranslation();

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
				<BattleOption />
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
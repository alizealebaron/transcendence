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

// Icones
import { GiCrossMark } from "react-icons/gi";

// Debug
import { lst_pokemons, lst_attacks } from './test_temp_data';
import FightFrame from '../organisms/battle/FightFrame';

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

	// Gestion de la pression d'une attaque (choix d'utilisateur)
	const handleClickPokemon = (pkm) => {
		console.log(`Vous avez cliqué sur le pokemon ${pkm.pkm_name}`);
	}

	// Gestion de la pression d'une attaque (choix d'utilisateur)
	const handleClickForfeit = () => {
		console.log(`Vous avez forfeit, nullos.`);
	}


	// === Return du component principal === //
	return (
		<div className="flex flex-col grow w-full md:min-h-0 md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:grid-rows-[minmax(0,1fr)_auto]">

			{/* Écran de bagarre : toute la largeur, prend la hauteur restante */}
			<div className="flex flex-col bg-red-600/30 min-h-[30vh] md:min-h-0 md:col-start-1 md:row-start-1">
				<FightFrame user={"You"} opponent={"Opponent"} user_team={lst_pokemons} opp_team={lst_pokemons}/>
			</div>

			{/* Chat : colonne de droite, sur les 2 lignes */}
			<div className="bg-pink-600/30 min-h-[21vh] md:min-h-0 md:col-start-2 md:row-start-1 md:row-span-2">
				Ecran de chat
			</div>

			{/* Boutons : hauteur automatique selon le contenu */}
			<div className="min-h-[36vh] md:min-h-0 md:col-start-1 md:row-start-2 flex flex-col items-center gap-3 pb-3">
				<BattleOption lst_attacks={lst_attacks} lst_pkms={lst_pokemons} handleClickAttack={handleClickAttack} handleClickSwitch={handleClickPokemon}/>
				<button 
					type="button"
					onClick={() => handleClickForfeit()}
					className="flex items-center gap-2 px-4 py-2 rounded bg-error text-blue0 border-2 border-error1 hover:brightness-90 hover:cursor-pointer"
				>
					<GiCrossMark />
					<span>{t("battle.options.forfeit")}</span>
				</button>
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
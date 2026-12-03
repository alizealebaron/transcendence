/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BattleOption.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/02 15:21:55 by alebaron        #+#    #+#              */
/* Updated: 2026/12/04 00:40:18 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useId } from 'react';

// Components
import Text from '../../atoms/text/Text';
import AttackButton from '../../atoms/button/AttackButton';

// Hooks
import { useTranslation } from 'react-i18next';
import SwitchPokemonButton from '../../atoms/button/SwitchPokemonButton';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

/* Component pour agir sur la bagar et pour prendre des décisions
** 
** is_waiting (bool)  : Permet de savoir si on est dans l'attente de l'autre joueur ou non
** lst_attacks        : Les différentes attaques et leurs informations à afficher
** handleClickAttack  : Méthode à appeler lorsque l'utilisateur clique sur une attaque
** handleClickSwitch  : Méthode à appeler lorsque l'utilisateur clique sur un pokémon de son équipe
** handleClickForfeit : Méthode à appeler lorsque l'utilisateur clique sur le bouton pour forfeit
*/
const BattleOption = ({is_waiting, lst_attacks, lst_pkms, handleClickAttack, handleClickSwitch}) => {

	// Récupération de la table de traduction
	const { t } = useTranslation();

	return (
		<div className="m-3">
			<Text text={t("battle.options.attacks")} class_css="text-center font-bold"/>
			<div className="grid grid-cols-2 gap-2 mt-3 md:flex md:flex-wrap md:items-center md:justify-center md:gap-15">
				{lst_attacks.map((move) => (
					<AttackButton key={move.atk_name} onClick={handleClickAttack} attack={move}/>
				))}
			</div>
			<Text text={t("battle.options.team")} class_css="text-center font-bold my-3"/>
			<div className="grid grid-cols-2 gap-2 mt-3 md:flex md:flex-wrap md:items-center md:justify-center md:gap-15">
				{lst_pkms.map((pkm) => (
					<SwitchPokemonButton pkm={pkm} onClick={handleClickSwitch}/>
				))}
			</div>
		</div>
	);
};

export default BattleOption;
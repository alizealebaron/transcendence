/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BattleOption.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/02 15:21:55 by alebaron        #+#    #+#              */
/* Updated: 2026/12/02 16:54:26 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React from 'react';

// Components
import Text from '../../atoms/text/Text';

// Hooks
import { useTranslation } from 'react-i18next';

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
const BattleOption = ({is_waiting, lst_attacks, handleClickAttack, handleClickSwitch, handleClickForfeit}) => {

	// Récupération de la table de traduction
	const { t } = useTranslation();

    return (
        <div className="m-3">
			<Text text={t("battle.options.attacks")} class_css="text-center font-bold"/>
			<div>
				
			</div>
        </div>
    );

};

export default BattleOption;
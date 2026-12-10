/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SwitchPokemonButton.jsx                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/03 23:48:31 by alebaron        #+#    #+#              */
/* Updated: 2026/12/04 00:49:12 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useId } from 'react';
import '../atoms.css';
import Text from '../text/Text';
import { capitalizeWordsAndSpace } from '../../../utils/utils';
import { Tooltip } from 'react-tooltip';
import { useTranslation } from 'react-i18next';
import PokemonImage from '../image/PokemonImage';
import TypeBadge from '../text/TypeBadge';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const SwitchPokemonButton = ({pkm, onClick, disabled = false}) => {

	// Récupération de l'ID du pokémon
	const tooltipId = useId();

	// Récupération de la table de traduction
	const { t } = useTranslation();

	const item_phrase = pkm.pkm_item ? `${t("battle.pkm_info.ability")}: ${capitalizeWordsAndSpace(pkm.pkm_ability)} / ${t("battle.pkm_info.item")}: ${capitalizeWordsAndSpace(pkm.pkm_item)}` : `${t("battle.pkm_info.ability")}: ${capitalizeWordsAndSpace(pkm.pkm_ability)}`

	return (
		<>
			<button
				onClick={() => onClick(pkm)}
				disabled={disabled}
				data-tooltip-id={tooltipId}
				className={`flex items-center justify-center gap-2 bg-blue5 text-blue0 border-blue1 border-2 rounded p-1 px-2 md:px-3 cursor-pointer enabled:hover:brightness-90 disabled:opacity-40 disabled:cursor-not-allowed w-40 h-full`}
			>
				<PokemonImage num_pkm={pkm.pkm_id} class_css={"w-8"}/>
				<Text text={capitalizeWordsAndSpace(pkm.pkm_name)} class_css='text-center'/>
			</button>

			<Tooltip id={tooltipId} style={{ backgroundColor: "#000E24"}}>
				<div style={{ display: 'flex', flexDirection: 'column' }}>
					<span className='font-bold text-center'>{capitalizeWordsAndSpace(pkm.pkm_name)}</span>
					<span className='flex items-center justify-center gap-2 my-1'>
						{pkm.pkm_types.map((type) => (
							<TypeBadge key={type} type={type} class_css="type_badge_little" />
						))}
					</span>
					<hr className='my-1'/>
					<span>HP: {pkm.pkm_hp}/{pkm.pkm_hp_max} <span className='text-xs font-whit1/80'>({Math.round(pkm.pkm_hp_percent)}%)</span></span>
					<span>{item_phrase}</span>
					<hr className='my-1'/>
					<ul className='list-disc list-inside'>
						{pkm.pkm_attacks.map((atk) => (
							<li key={atk.atk_name}>{capitalizeWordsAndSpace(atk.atk_name)} <span className='text-xs brightness-90'>({atk.atk_pp_restant}/{atk.atk_pp})</span></li>
						))}
					</ul>
				</div>
			</Tooltip>
		</>
	);
};

export default SwitchPokemonButton;
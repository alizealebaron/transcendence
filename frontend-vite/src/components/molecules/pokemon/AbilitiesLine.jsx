/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AbilitiesLine.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 14:49:56 by alebaron        #+#    #+#              */
/* Updated: 2026/11/23 15:48:46 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import { capitalizeFirst } from '../../../utils/utils';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const AbilitiesLine = ({abi, is_hidden, is_selected = false, onClick}) => {

	const { t } = useTranslation();

	const css = is_selected ? "abi_line abi_selected" : "abi_line";

	return (
	<li className={css} onClick={onClick}>
		<span className='font-bold'>{capitalizeFirst(abi.abi_name)}</span>
		{is_hidden && (
			<span className='rounded bg-blue3 px-1.5 text-xs'>{t('teambuilder.info.hidden_ability')}</span>
		)}
		{abi.abi_description && (
			<span className='opacity-80'>{abi.abi_description}</span>
		)}
	</li>);
};

export default AbilitiesLine;
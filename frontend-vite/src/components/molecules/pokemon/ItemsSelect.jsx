/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ItemsSelect.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 17:08:34 by alebaron        #+#    #+#              */
/* Updated: 2026/11/23 17:13:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import { capitalizeFirst } from '../../../utils/utils';
import { useTranslation } from 'react-i18next';
import { useGetAllItems } from '../../../hooks/api/useItem';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const ItemsSelect = ({id_item_selected}) => {

	// Hook
	const { t } = useTranslation();
	const { data, error, isPending } = useGetAllItems();

	// Traitement du loading
	if (isPending) { return (<div className='abi_line'>{t('common.loading')}</div>) }

	// Retour du composant
	return (
		<li className={css} onClick={onClick}>
			<span className='font-bold'>{capitalizeFirst(abi.abi_name)}</span>
			{is_hidden && (
				<span className='rounded bg-blue3 px-1.5 text-xs'>{t('teambuilder.info.hidden_ability')}</span>
			)}
			{abi.abi_description && (
				<span className='opacity-80'>{abi.abi_description}</span>
			)}
		</li>
	);
};

export default ItemsSelect;
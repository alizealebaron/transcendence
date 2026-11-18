/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SettingsCard.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/30 16:05:26 by alebaron        #+#    #+#              */
/* Updated: 2026/10/30 16:55:59 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import Text from '../../atoms/text/Text';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const SettingsCard = ({title, icone, children}) => {

	return (
		<div className="bg-blue1 border-2 rounded border-yell4 py-4 px-3 w-full md:w-1/2 my-8">
			<div className='flex items-center gap-2 mb-3'>
				{icone}
				<Text text={title} class_css="text-lg"/>
			</div>
			{children}
		</div>
	);
};

export default SettingsCard;

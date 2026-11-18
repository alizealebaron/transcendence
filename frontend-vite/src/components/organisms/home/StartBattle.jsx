/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* StartBattle.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 17:22:45 by alebaron        #+#    #+#              */
/* Updated: 2026/10/20 17:53:02 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useTranslation } from 'react-i18next';
import SelectTeam from '../../molecules/home/SelectTeam';
import LinkButton from '../../atoms/button/LinkButton';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const StartBattle = () => {

	const { t } = useTranslation();

	return (
		<div className="w-full md:w-2/4 lg:w-1/4 bg-blue2 text-whit1 p-2 rounded grid col-1 gap-5 m-auto">
			<p className="text-center">Select a Team</p>
			<SelectTeam />
			<LinkButton label="Lancez le combat !" class_css="btn btn-red"/>
		</div>
	);

};

export default StartBattle;

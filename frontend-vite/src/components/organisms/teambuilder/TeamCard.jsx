/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeamCard.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 17:56:56 by alebaron        #+#    #+#              */
/* Updated: 2026/11/09 18:06:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useTranslation } from 'react-i18next';


/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Teambuilder = () => {

	const { t } = useTranslation();

	return (
		<div className="w-full md:w-2/4 lg:w-1/4 bg-blue2 text-whit1 p-2 rounded grid col-1 gap-5 m-auto">
			<p className="text-center">Select a Team</p>
			<SelectTeam />
			<LinkButton label="Lancez le combat !" class_css="btn btn-red"/>
		</div>
	);

};

export default Teambuilder;

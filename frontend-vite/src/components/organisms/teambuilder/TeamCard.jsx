/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeamCard.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 17:56:56 by alebaron        #+#    #+#              */
/* Updated: 2026/11/10 17:22:48 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';

import { useTranslation } from 'react-i18next';

import Subtitle from '../../atoms/text/Subtitle';
import TeamDisplay from '../../molecules/teambuilder/TeamDisplay';
import LinkButton from '../../atoms/button/LinkButton';

import { FaPencilAlt } from "react-icons/fa";
import { FaCopy } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const TeamCard = ({team}) => {

	const { t } = useTranslation();

	return (
		<div className="w-full md:w-7/10 bg-blue1 text-whit1 p-4 rounded grid col-1 gap-5 m-auto my-5">
			<Subtitle text={team.team_name} class_css="text-xl"/>
			<TeamDisplay lst_num_pkm={team.pokemons} class_css="team_display"/>
			
			<div className='flex items-center justify-center gap-10'>
				<LinkButton label={<FaPencilAlt />} class_css="btn btn-yell"/>
				<LinkButton label={<FaCopy />} class_css="btn btn-blue"/>
				<LinkButton label={<FaTrash />} class_css="btn btn-red"/>
			</div>
		</div>
	);
};

export default TeamCard;

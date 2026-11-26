/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeamCard.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 17:56:56 by alebaron        #+#    #+#              */
/* Updated: 2026/11/17 05:19:22 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { Link } from "react-router";

// Components
import Subtitle from '../../atoms/text/Subtitle';
import TeamDisplay from '../../molecules/teambuilder/TeamDisplay';
import LinkButton from '../../atoms/button/LinkButton';

// Icones
import { FaPencilAlt } from "react-icons/fa";
import { FaCopy } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

// Hooks
import { useTranslation } from 'react-i18next';
import { useDeleteTeam } from '../../../hooks/api/useTeam';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const TeamCard = ({ team, showSnackbar }) => {

	// === Déclaration des hooks ===
	const { t } = useTranslation();
	const deleteTeam = useDeleteTeam();

	// === Méthodes de handle de boutons ===
	const handleDelete = (id) => {
		deleteTeam.mutate(
			id,
			{
				onSuccess: () => {
					showSnackbar("success", t("teambuilder.success.delete"));
				},
				onError: () => {
					showSnackbar("error", t("teambuilder.error.delete"));
				}
			}
		);
	};

	console.log(team);

	// === Composant à return ===
	return (
		<div className="w-full md:w-7/10 bg-blue1 text-whit1 p-4 rounded grid col-1 gap-5 m-auto my-5">
			<Subtitle text={team.team_name} class_css="text-xl"/>
			<TeamDisplay lst_num_pkm={team.pokemons} class_css="team_display"/>
			
			<div className='flex items-center justify-center gap-10'>
				<LinkButton label={<FaCopy />} class_css="btn-icone btn-blue" ariaLabel={t("common.copy")}/>
				<Link to={`/builder/${team.team_id}`} className='btn-icone btn-yell'><FaPencilAlt /></Link>
				<LinkButton label={<FaTrash />} class_css="btn-icone btn-red" ariaLabel={t("common.delete")} onclick={() => handleDelete(team.team_id)}/>
			</div>
		</div>
	);
};

export default TeamCard;

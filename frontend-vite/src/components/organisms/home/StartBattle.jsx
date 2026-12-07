/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* StartBattle.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 17:22:45 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 14:53:16 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SelectTeam from '../../molecules/home/SelectTeam';
import LinkButton from '../../atoms/button/LinkButton';
import { useGetMyTeam } from '../../../hooks/api/useTeam';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const StartBattle = () => {

	const { t } = useTranslation();

	// === Données === //
	// Même hook que dans SelectTeam
	// Avec TanStack Query la requête est partagée via le cache, il n'y a pas de double appel réseau
	const { data } = useGetMyTeam({ enabled: true });
	const teams = data?.teamList ?? [];

	// === État === //
	// null = l'utilisateur n'a encore rien choisi
	const [selectedTeamId, setSelectedTeamId] = useState(null);

	// Team choisie, sinon la première de la liste (undefined tant que ça charge)
	const selectedTeam = teams.find((team) => team.team_id === selectedTeamId) ?? teams[0];

	return (
		<div className="w-full md:w-2/4 lg:w-1/4 bg-blue2 text-whit1 p-2 rounded grid col-1 gap-5 m-auto">
			<p className="text-center">{t('battle.modal.select_team')}</p>
			<SelectTeam
				selectedTeam={selectedTeam}
				onSelect={(team) => setSelectedTeamId(team.team_id)}
			/>
			<LinkButton label={t("navigation.find_opp")} class_css="btn btn-red"/>
		</div>
	);

};

export default StartBattle;
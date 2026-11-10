/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeambuilderSelection.jsx                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:09:35 by alebaron        #+#    #+#              */
/* Updated: 2026/11/10 15:34:45 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useTranslation } from 'react-i18next';
import { useGetMyTeam } from '../../hooks/useTeam';
import TeamCard from '../organisms/teambuilder/TeamCard';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const TeambuilderSelection = ({ user }) => {

	// La traduction, tu commences à connaître
	const { t } = useTranslation();

	// Le hook est toujours appelé, il ne lance la requête que si user existe
	const { data, isLoading, error } = useGetMyTeam({ enabled: !!user });

	// Les return en cas de soucis
	if (!user) return <p>{t("teambuilder.visitor_help")}</p>;
	if (isLoading) return <p>{t("common.loading")}</p>;
	if (error) return <p>{t("common.error")} {error.status} : {error.message}</p>;

	const teams = data?.teamList ?? [];

	if (teams.length === 0) return <p>{t("teambuilder.no_team")}</p>;

	return (
		<div>
			{teams.map((team) => (
				<TeamCard team={team} key={team.team_id}/>
			))}
		</div>
	);
};


export default TeambuilderSelection;
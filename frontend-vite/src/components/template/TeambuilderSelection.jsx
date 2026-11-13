/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeambuilderSelection.jsx                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:09:35 by alebaron        #+#    #+#              */
/* Updated: 2026/11/13 15:11:31 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useState, useCallback } from 'react';

// Components
import NewTeamModal from '../organisms/modal/NewTeamModal';
import TeamCard from '../organisms/teambuilder/TeamCard';
import LinkButton from '../atoms/button/LinkButton';
import Snackbar from '../molecules/snackbar/Snackbar';
import Alert from '@mui/material/Alert';

// Icones
import { IoMdAddCircleOutline } from "react-icons/io";

// Hooks
import { useTranslation } from 'react-i18next';
import { useGetMyTeam } from '../../hooks/useTeam';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Je suis qu'au début du développement de cette page mais je prévois que mon code va bientôt devenir illisible
// Du coup j'essaie de commenter avec des commentaires pertinents, comme ceux-ci.
const TeambuilderSelection = ({ user }) => {

	// === Déclarations des hooks === //

	// == Hook d'appel à l'API == //
	
	// Le hook est toujours appelé, il ne lance la requête que si user existe
	const { data, isLoading, error } = useGetMyTeam({ enabled: !!user });

	// == Hook et gestion de la snackbar == //
	
	// == Gestion de la snackbar (Y'a des hooks dedans donc avant le return) == //
	const [snackbar, setSnackbar] = useState({
		open: false,
		severity: "success",
		message: "",
	});
	
	// Méthodes pour gérer la snackbar
	const showSnackbar = (severity, message) => {
		setSnackbar({ open: true, severity, message });
	};
	
	const closeSnackbar = () => {
		setSnackbar((prev) => ({ ...prev, open: false }));
	};

	// == Gestion de la modal de création de team == //

	const [isModalOpen, setisModalOpen] = useState(false);
	const closeModal = useCallback(() => setisModalOpen(false), []);

	// == Autres Hooks == //

	// Hooks de traduction
	const { t } = useTranslation();

	// === Les composants à return selon les infos qu'on a === //

	// Les return en cas de soucis
	if (!user) return <p>{t("teambuilder.visitor_help")}</p>;
	if (isLoading) return <p>{t("common.loading")}</p>;
	if (error) return <p>{t("common.error")} {error.status} : {error.message}</p>;

	const teams = data?.teamList ?? [];

	// On retourne quasiment rieng si pas de team
	if (teams.length === 0) return <p>{t("teambuilder.no_team")}</p>;

	// Le composant qu'on renvoit à notre papa
	return (
		<div className='grid place-items-center'>
			<LinkButton 
				label={<><IoMdAddCircleOutline /> {t("teambuilder.create_team")}</>}
				class_css="btn btn-yell w-60"
				onclick={() => setisModalOpen((open) => !open)}
			/>

			{teams.map((team) => (
				<TeamCard team={team} showSnackbar={showSnackbar} key={team.team_id}/>
			))}

			<Snackbar open={snackbar.open} onClose={closeSnackbar}>
				<Alert
					onClose={closeSnackbar}
					severity={snackbar.severity}
					variant="filled"
					sx={{ width: '100%' }}
				>
					{snackbar.message}
				</Alert>
			</Snackbar>
			<NewTeamModal mode={isModalOpen} onClose={closeModal} showSnackbar={showSnackbar}/>
		</div>
	);
};


export default TeambuilderSelection;
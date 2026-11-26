/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* TeambuilderSelection.jsx                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 14:09:35 by alebaron        #+#    #+#              */
/* Updated: 2026/11/20 14:13:52 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useState, useCallback, useMemo } from 'react';

// Components
import NewTeamModal from '../organisms/modal/NewTeamModal';
import TeamCard from '../organisms/teambuilder/TeamCard';
import SearchBar from '../molecules/search/SearchBar';
import Snackbar from '../molecules/snackbar/Snackbar';
import LinkButton from '../atoms/button/LinkButton';
import Alert from '@mui/material/Alert';

// Icones
import { IoMdAddCircleOutline } from "react-icons/io";

// Hooks
import { useTranslation } from 'react-i18next';
import { useGetMyTeam } from '../../hooks/api/useTeam';
import useDebounce from '../../hooks/utils/useDebounce';
import { useLocation } from 'react-router';


/* +---------------------------------------------------------------------+ */
/* |                        Sous organisme static                        | */
/* +---------------------------------------------------------------------+ */

// Je suis qu'au début du développement de cette page mais je prévois que mon code va bientôt devenir illisible
// Du coup j'essaie de commenter avec des commentaires pertinents, comme ceux-ci.

// Fonction pour mettre tout en minuscule pour comparer
const normalize = (str) => str.toLowerCase();

// Page vue par les visiteurs
const TeambuilderVisitor = () => {
	
	// == Hook de traduction == //
	const { t } = useTranslation();

	return (
		<div className='grid place-items-center gap-4'>
			<p>{t("teambuilder.visitor_help")}</p>

			{/* Accès à la page de création d'équipe temporaire (sans compte) */}
			<LinkButton
				label={<><IoMdAddCircleOutline /> {t("teambuilder.create_team")}</>}
				class_css="btn btn-yell w-60"
				onclick={() => window.location.href='/builder/temp'}
			/>
		</div>
	);

};

// Page vue par les utilisateurs
const TeambuilderUser = () => {

	// === Déclarations des hooks === //

	const { t } = useTranslation();

	// == Hook d'appel à l'API == //
	const { data, isLoading, error } = useGetMyTeam({ enabled: true });

	// == Gestion de la snackbar == //
	const [snackbar, setSnackbar] = useState({
		open: false,
		severity: "success",
		message: "",
	});

	const showSnackbar = (severity, message) => {
		setSnackbar({ open: true, severity, message });
	};

	const closeSnackbar = () => {
		setSnackbar((prev) => ({ ...prev, open: false }));
	};

	// Déclaration des hooks de recherche
	const [input, setInput] = useState("");
	const debouncedInput = useDebounce(input, 500);
	const query = debouncedInput.trim();

	// == Gestion de la modal de création de team == //
	const [isModalOpen, setisModalOpen] = useState(false);
	const closeModal = useCallback(() => setisModalOpen(false), []);

	const teams = data?.teamList ?? [];

	// Filtre puis trie les utilisateurs quand `data` ou la recherche change
    const results = useMemo(() => {
        if (!query) return teams;

        const normalizedQuery = normalize(query);

        return teams
            .filter((team) => normalize(team.team_name).startsWith(normalizedQuery))
            .sort((a, b) => a.team_name.localeCompare(b.team_name));
    }, [teams, query]);

	// === Les return en cas de soucis === //

	if (isLoading) return <p>{t("common.loading")}</p>;
	if (error) return <p>{t("common.error")} {error.status} : {error.message}</p>;

	// === Le composant principal === //

	return (
		<div className='grid place-items-center'>

			<div className='md:flex md:items-center w-full md:w-7/10 gap-10'>
				<SearchBar
				placeholder={t("teambuilder.search_placeholder")}
				class_css="search-bar search-bar-yell md:w-8/10"
				setInput={setInput}
				/>
				<LinkButton
					label={<><IoMdAddCircleOutline /> {t("teambuilder.create_team")}</>}
					class_css="btn-search btn-yell w-full mt-3 md:mt-0 md:w-2/10"
					onclick={() => setisModalOpen((open) => !open)}
				/>
			</div>

			{teams.length === 0 && <p className='mt-10'>{t("teambuilder.no_team")}</p>}

			{results.map((team) => (
				<TeamCard team={team} showSnackbar={showSnackbar} key={team.team_id} />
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

			<NewTeamModal mode={isModalOpen} onClose={closeModal} showSnackbar={showSnackbar} />
		</div>
	);
};

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const TeambuilderSelection = ({ user }) => {
	return user ? <TeambuilderUser /> : <TeambuilderVisitor />;
};

export default TeambuilderSelection;
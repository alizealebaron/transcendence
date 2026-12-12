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

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import SelectTeam from '../../molecules/home/SelectTeam';
import LinkButton from '../../atoms/button/LinkButton';
import { useGetMyTeam } from '../../../hooks/api/useTeam';
import { useBattle } from '../../../hooks/battle/BattleProvider';
import { errorMessage } from '../../../services/battleProtocol';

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

	// === Combat (websocket) === //
	// Tout ce qui touche aux défis vient de la BattleProvider : on lit l'état, on appelle des actions.
	const {
		connected,
		error,
		joinQueue,
		leaveQueue,
		dismissError,
	} = useBattle();

	// === État === //
	// null = l'utilisateur n'a encore rien choisi
	const [selectedTeamId, setSelectedTeamId] = useState(null);

	// Permet de savoir si l'utilisateur est dans la queue ou non
	const [isSearching, setIsSearching] = useState(false);

	// Team choisie, sinon la première de la liste (undefined tant que ça charge)
	const selectedTeam = teams.find((team) => team.team_id === selectedTeamId) ?? teams[0];

	// === Fonctions autres === //

	// Sédactive le bouton s'il y a eu une erreur
	useEffect(() => {
		if (error) {
			console.log("Y'a eu une erreur :", error);
			setIsSearching(false);
		}
	}, [error]);

	const handleStartSearching = () => {
		setIsSearching(true);
		joinQueue(selectedTeam.team_id);
	}

	const handleLeaveSearching = () => {
		setIsSearching(false);
		leaveQueue();
	}

	return (
		<div className="w-full md:w-2/4 lg:w-1/4 bg-blue2 text-whit1 p-2 rounded grid col-1 gap-4 m-auto">
			<p className="text-center">{t('battle.modal.select_team')}</p>
			<div>
				<SelectTeam
					selectedTeam={selectedTeam}
					onSelect={(team) => setSelectedTeamId(team.team_id)}
				/>
				{error && <p className="text-error mt-2 text-center text-xs">{errorMessage(error)}</p>}
			</div>
			{	
				isSearching ? (<LinkButton label={t("navigation.cancel_queue")} class_css="btn btn-yell" onclick={handleLeaveSearching}/>) : 
				(<LinkButton label={t("navigation.find_opp")} class_css="btn btn-red" onclick={handleStartSearching} />)
			}
			
		</div>
	);

};

export default StartBattle;
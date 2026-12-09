/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AcceptChallengeLine.jsx                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/09 12:42:19 by alebaron        #+#    #+#              */
/* Updated: 2026/12/09 17:11:25 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useId, useState } from 'react';

import { GiCrossedSwords } from "react-icons/gi";

import Text from '../../atoms/text/Text';
import SelectTeam from '../../molecules/home/SelectTeam';

import { FaCheck, FaTimes } from 'react-icons/fa';
import { ImCross } from "react-icons/im";

import { useGetMyTeam } from '../../../hooks/api/useTeam';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const AcceptChallengeLine = ({ challenge, onAccept, onDecline }) => {

	const { t } = useTranslation();
	const { data } = useGetMyTeam({ enabled: true });
	const teams = data?.teamList ?? [];

	const [selectedTeamId, setSelectedTeamId] = useState(null);
	const selectedTeam = teams.find((team) => team.team_id === selectedTeamId) ?? teams[0];

	return (
		<div
			className="my-2 flex flex-col justify-between gap-3 p-4 rounded-xl border-2 border-blue5 bg-blue3 md:flex-row md:items-center md:gap-2"
		>
			{/* Challenger */}
			<div className="flex justify-center md:justify-start md:text-left items-center gap-3 md:min-w-30 text-center">
				<div className="flex min-w-0 flex-col leading-tight">
					<span className="text-[10px] uppercase tracking-[0.2em] text-whit1/60">
						{t('battle.challenge.from')}
					</span>
					<span className="truncate text-lg font-bold text-yell2">
						{challenge.from.username}
					</span>
				</div>
			</div>

			{/* Sélecteur de team */}
			<div className="flex flex-1 flex-col gap-1">
				<div className="[&>div]:border-blue5 [&>div]:bg-blue1/60 [&>div]:shadow-inner">
					<SelectTeam
						selectedTeam={selectedTeam}
						onSelect={(team) => setSelectedTeamId(team.team_id)}
					/>
				</div>
			</div>

			{/* Actions */}
			<div className="grid grid-cols-2 gap-3 justify-center place-items-center md:flex md:min-w-30 md:flex-col lg:flex-row">
				<button
					type="button"
					onClick={() => onAccept?.(challenge.challengeId, selectedTeam.team_id)}
					disabled={!selectedTeam}
					className="btn-icone btn-yell"
				>
					<FaCheck />
				</button>

				<button
					type="button"
					onClick={() => onDecline?.(challenge.challengeId)}
					className="btn-icone btn-red"
				>
					<FaTimes />
				</button>
			</div>
		</div>
	);
};

export default AcceptChallengeLine;
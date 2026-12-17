/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SelectTeam.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/20 16:15:35 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 18:18:36 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';

import { useState, useRef, useEffect } from 'react';
import { useGetMyTeam } from '../../../hooks/api/useTeam';
import { useTranslation } from 'react-i18next';
import { useSession } from '../../../hooks/api/useSession';

import PokemonImage from '../../atoms/image/PokemonImage';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const SelectTeam = ({ selectedTeam, onSelect, disabled = false }) => {

	const { t } = useTranslation();
	const { isAuthenticated } = useSession();
	const { data, isLoading, error } = useGetMyTeam(!!isAuthenticated);

	return (
		<div className="rounded bg-blue3 border-2 border-yell3 py-1">
			{error ? (
				<p>{t('common.error')} : {error.message}</p>
			) : isLoading ? (
				<p>{t('common.loading')}</p>
			) : (
				<SelectMyTeam
					data={data}
					selectedTeamId={selectedTeam?.team_id}
					onSelect={onSelect}
					disabled={disabled}
				/>
			)}
		</div>
	);

};

const SelectMyTeam = ({ data, selectedTeamId, onSelect, disabled }) => {

	const teams = data?.teamList ?? [];
	const [open, setOpen] = useState(false);
	const ref = useRef(null);
	const { t } = useTranslation();

	const selected = teams.find((team) => team.team_id === selectedTeamId) ?? teams[0];

	// Fermer le menu au clic à l'extérieur
	useEffect(() => {
		const handleClickOutside = (e) => {
			if (ref.current && !ref.current.contains(e.target)) setOpen(false);
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	if (!selected) return (
		<button
			type="button"
			onClick={() => setOpen((o) => !o)}
			className="flex w-full items-center justify-center px-8"
		>
			<div className="text-xs opacity-80 m-3">
				{t('teambuilder.no_team')}
			</div>
		</button>
	);

	const handleSelect = (team) => {
		onSelect?.(team);
		setOpen(false);
	};

	return (

		<div ref={ref} className="relative">

			{/* Bouton : nom de la team + pokémons + flèche */}
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				className="relative flex w-full items-center justify-center px-8"
				disabled={disabled}
			>
				<div className="flex flex-col items-center">
					<span className="text-xs md:text-base mb-2 font-bold">{selected.team_name}</span>
					<TeamPokemons pokemons={selected.pokemons} />
				</div>

				{/* Flèche hors du flux : elle ne décale plus le contenu */}
				<span className="absolute inset-y-0 right-2 flex items-center">
					<span className={`transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
				</span>
			</button>

			{/* Menu déroulant avec scroll */}
			{open && (
				<ul className="absolute left-0 right-0 top-full z-10 mt-1 max-h-60 overflow-y-auto rounded border-2 border-blue1 bg-blue2 text-whit1 shadow-lg">
					{teams.map((team) => (
						<li key={team.team_id}>
							<button
								type="button"
								onClick={() => handleSelect(team)}
								className={`flex w-full flex-col items-center px-2 py-1 hover:bg-blue3 ${
									team.team_id === selected.team_id ? 'bg-blue3' : ''
								}`}
							>
								<span className="text-xs font-bold">{team.team_name}</span>
								<TeamPokemons pokemons={team.pokemons} />
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
};

const TeamPokemons = ({ pokemons }) => {

	const { t } = useTranslation();

	if (!pokemons.length) {
		return <span className="text-xs italic opacity-60">{t('teambuilder.team.empty')}</span>;
	}

	return (
		<div className="flex gap-3">
			{[...pokemons]
				.sort((a, b) => a.pkm_slot - b.pkm_slot)
				.map((pkm) => (
					<span key={pkm.pkm_slot} title={pkm.pkm_name}>
						<PokemonImage
							class_css="h-15 w-15 object-contain"
							num_pkm={pkm.pkm_id}
							pkm_name={pkm.pkm_name}
						/>
					</span>
				))}
		</div>
	);
};

export default SelectTeam;
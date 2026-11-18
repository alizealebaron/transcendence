/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderTemplate.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/17 05:28:07 by alebaron        #+#    #+#              */
/* Updated: 2026/11/18 14:26:01 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useState, useCallback, useMemo } from 'react';
import { Link } from "react-router";

// Components
import LinkButton from '../atoms/button/LinkButton';
import Subtitle from '../atoms/text/Subtitle';
import PokemonSelect from '../molecules/teambuilder/PokemonSelect';

// Icones
import { FaCircleXmark } from "react-icons/fa6"; 
import { LuImport } from "react-icons/lu";
import { IoIosSave } from "react-icons/io";
import { FaCircleCheck } from "react-icons/fa6";
import { IoArrowBack } from "react-icons/io5";
import { FaPencilAlt } from "react-icons/fa";

// Hooks
import { useParams } from "react-router";
import { useGetATeam, useModifyTeamName } from '../../hooks/useTeam';
import { Navigate, Outlet, useLocation } from "react-router";
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Template                               | */
/* +---------------------------------------------------------------------+ */

// Pour le bien être des développeurs et des potentiels lecteurs de ce code, ce components sera découpés en diverses parties s'autogérant
export default function BuilderTemplate() 
{
    // == Hook de récupération de l'ID de l'équipe == //
    const { teamId } = useParams();

	// == Hook d'appel à l'API == //
	const { data, isLoading, error } = useGetATeam(teamId);

	// == Hook de localisation == //
	const location = useLocation();

	// == Hook de traduction == //
	const { t } = useTranslation();

	// == Changement de vue selon si loading ou error == //
	if (isLoading) return <p>Chargement…</p>;

	if (error && teamId != "temp") {
		return <Navigate to="/" replace state={{ from: location }} />;
	}

	// == Return de la vrai vue la vrai là == //

	return (
		// const pkm
		<>
			<div className='flex justify-between'>
				<Link to={`/teambuilder`} className='btn-simple'><><IoArrowBack /> <span className="hidden md:inline">{t("teambuilder.builder_button.back")}</span></></Link>
				<div className='flex items-center gap-2'>
					<LinkButton
						label={<><FaCircleXmark className='size-4'/> <span className="hidden md:inline">{t("teambuilder.builder_button.clear_all")}</span></>}
						class_css="btn-icone md:btn btn-red"
					/>
					<LinkButton
						label={<><LuImport /> <span className="hidden md:inline">Showdown</span></>}
						class_css="btn-icone md:btn btn-blue-light"
					/>
					<LinkButton
						label={<><FaCircleCheck className='size-4'/> <span className="hidden md:inline">{t("teambuilder.builder_button.validate")}</span></>}
						class_css="btn-icone md:btn btn-blue-light"
					/>
					<LinkButton
						label={<><IoIosSave /> <span className="hidden md:inline">{t("common.save")}</span></>}
						class_css="btn-icone md:btn btn-yell"
					/>
				</div>
			</div>

			<TeamName team={data.team}/>

			<div className='mx-auto mt-7 grid grid-cols-3 gap-2 md:gap-5 md:grid-cols-6'>
				{/* <PokemonSelect pkm_id={581}/>
				<PokemonSelect pkm_id={581}/>
				<PokemonSelect pkm_id={581}/>
				<PokemonSelect pkm_id={581}/>
				<PokemonSelect pkm_id={581}/>	
				<PokemonSelect pkm_id={581}/>
				 */}
				{Array.from({ length: 6 }, (_, i) => (
					<PokemonSelect key={i} pkm={data.team.pokemons[i] ?? null} />
				))}
			</div>
		</>
	);
}

/* +---------------------------------------------------------------------+ */
/* |                           Sous components                           | */
/* +---------------------------------------------------------------------+ */

// Affichage et gestion du changement de nom d'ékip
const TeamName = ({team}) => {

	// Hooks
	const [isEditing, setIsEditing] = useState(false);
	const [inputValue, setInputValue] = useState(team.team_name);
	const { mutate, error, isPending, reset } = useModifyTeamName();
	
	// Functions

	const cancelEditing = () => {
		setInputValue(team.team_name);
		reset();
		setIsEditing(false);
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') save();
		if (e.key === 'Escape') cancelEditing();
	};

	const handleSave = () => {
		const newValue = inputValue.trim();

		// Rien n'a changé : on quitte simplement le mode édition
		if (newValue === team.team_name) {
			setIsEditing(false);
			return;
		}

		mutate(
			{ id: team.team_id, data: { team_name: newValue } },
			{
				onSuccess: () => setIsEditing(false),
			}
		);
	};

	// Components
	if (isEditing) 
	{
		return (
			<div className='flex gap-2 items-center justify-center mt-5'>
				<input
					type="text"
					value={inputValue}
					onChange={(e) => setInputValue(e.target.value)}
					onKeyDown={handleKeyDown}
					disabled={isPending}
					autoFocus
					className='input input-blue p-1'
				/>
				
				<LinkButton
					label={<><IoIosSave/></>}
					class_css="btn-potiron btn-yell"
					onclick={() => handleSave()}
				/>
			</div>
		);
	}
	else
	{
		return (
			<div className='flex gap-2 items-center justify-center mt-5'>
				<Subtitle text={team.team_name} class_css='subtitle'/>
				<LinkButton
					label={<><FaPencilAlt /></>}
					class_css="btn-potiron btn-yell"
					onclick={() => setIsEditing(true)}
				/>
			</div>
		);
	}
}
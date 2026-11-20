/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderTemplate.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/17 05:28:07 by alebaron        #+#    #+#              */
/* Updated: 2026/11/20 15:46:29 by alebaron        ###   ########.fr       */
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
import { useModifyTeamName } from '../../hooks/api/useTeam';
import { useTranslation } from 'react-i18next';
import { useTeamDraft } from '../../hooks/teambuilder/useTeamDraft';
import PokemonTable from '../organisms/table/PokemonTable';

/* +---------------------------------------------------------------------+ */
/* |                              Template                               | */
/* +---------------------------------------------------------------------+ */

// Pour le bien être des développeurs et des potentiels lecteurs de ce code, ce components sera découpés en diverses parties s'autogérant
export default function BuilderTemplate({data, pokemons}) 
{
	// == Hook de traduction == //
	const { t } = useTranslation();

	// == Hook de gestion du brouillon == //
	const { draft, isDirty, isFull, count, setName, addPokemon, updatePokemon, removePokemon, clearAll } = useTeamDraft(data.team);

	// Gestion du Tableau Pokémon
	const [isTableOpen, setIsTableOpen] = useState(false);
	const closeTable = useCallback(() => setIsTableOpen(false), []);
	const toggleTable = useCallback(() => setIsTableOpen(prev => !prev), []);

	const handleClick = (data) => {
		const temp_data = {
			pkm_id: data.pkm_id,
			pkm_name: data.pkm_name,
			types: data.types.map((item) => item.type.type_name)
		}
		addPokemon(temp_data);
		if (count + 1 >= 6) closeTable();
	}

	// == Return de la vrai vue la vrai là == //
	return (
		<>
			<ButtonBar t={t} clearAll={clearAll}/>
			<TeamName name={draft.team_name} setName={setName}/>

			<div className='mx-auto mt-7 mb-5 grid grid-cols-3 gap-2 md:gap-5 md:grid-cols-6'>
				{Array.from({ length: 6 }, (_, i) => (
					<PokemonSelect 
						key={i} 
						pkm={draft.pokemons[i] ?? null}
						index={i}
						removePokemon={removePokemon}
						showTable={toggleTable}
					/>
				))}
			</div>
			<PokemonTable pokemons={pokemons} mode={isTableOpen} onClose={closeTable} handleClick={handleClick}/>
		</>
	);
}

/* +---------------------------------------------------------------------+ */
/* |                           Sous components                           | */
/* +---------------------------------------------------------------------+ */

const ButtonBar = ({t, clearAll}) => {

	return (
		<div className='flex justify-between'>
			<Link to={`/teambuilder`} className='btn-simple'><><IoArrowBack /> <span className="hidden md:inline">{t("teambuilder.builder_button.back")}</span></></Link>
			<div className='flex items-center gap-2'>
				<LinkButton
					label={<><FaCircleXmark className='size-4'/> <span className="hidden md:inline">{t("teambuilder.builder_button.clear_all")}</span></>}
					class_css="btn-icone md:btn btn-red"
					onclick={() => clearAll()}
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
	);

}

// Affichage et gestion du changement de nom d'ékip
const TeamName = ({name, setName}) => {

	// Hooks
	const [isEditing, setIsEditing] = useState(false);
	const [inputValue, setInputValue] = useState(name);

	// Functions

	const cancelEditing = () => {
		setInputValue(name);
		reset();
		setIsEditing(false);
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') save();
		if (e.key === 'Escape') cancelEditing();
	};

	const handleSave = () => {
		const newValue = inputValue.trim();

		// On ne remplace le nom que s'il a changé et n'est pas vide
		if (newValue && newValue !== name) setName(newValue);

		setIsEditing(false);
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
				<Subtitle text={name} class_css='subtitle'/>
				<LinkButton
					label={<><FaPencilAlt /></>}
					class_css="btn-potiron btn-yell"
					onclick={() => setIsEditing(true)}
				/>
			</div>
		);
	}
}
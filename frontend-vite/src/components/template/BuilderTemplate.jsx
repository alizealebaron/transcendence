/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BuilderTemplate.jsx                               :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/17 05:28:07 by alebaron        #+#    #+#              */
/* Updated: 2026/12/04 00:33:07 by alebaron        ###   ########.fr       */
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
import PokemonTable from '../organisms/table/PokemonTable';
import Text from '../atoms/text/Text';
import TypeBadge from '../atoms/text/TypeBadge';
import AnimatedPokemonImage from '../atoms/image/AnimatedPokemonImage';
import AbilitiesLine from '../molecules/pokemon/AbilitiesLine';
import ItemsModal from '../organisms/modal/ItemsModal';
import ObjectImage from '../atoms/image/ObjectImage';
import NatureSelect from '../molecules/pokemon/NatureSelect';
import MoveLine from '../molecules/pokemon/MoveLine';
import MoveModal from '../organisms/modal/MoveModal';
import StatRangeSelect from '../molecules/pokemon/StatRangeSelect';
import GenderSelect from '../molecules/pokemon/GenderSelect';
import StatInfoLine from '../molecules/pokemon/StatInfoLine';
import Snackbar from '../molecules/snackbar/Snackbar';
import Alert from '@mui/material/Alert';

// Icones
import { FaCircleXmark } from "react-icons/fa6";
import { LuImport } from "react-icons/lu";
import { IoIosSave } from "react-icons/io";
import { FaCircleCheck } from "react-icons/fa6";
import { IoArrowBack } from "react-icons/io5";
import { FaPencilAlt } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

// Hooks
import { useModifyTeam, useModifyTeamName, useValidateTeam } from '../../hooks/api/useTeam';
import { useTranslation } from 'react-i18next';
import { useTeamDraft } from '../../hooks/teambuilder/useTeamDraft';
import { useGetAPokemon } from '../../hooks/api/usePokemon';
import { useGetAllNatures } from '../../hooks/api/useNature';

// Functions utils
import { capitalizeAndSpace, capitalizeFirst } from '../../utils/utils';
import ValidationModal from '../organisms/modal/ValidationModal';
import ShowdownModal from '../organisms/modal/ShowdownModal';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

const MAX_EV_PER_STAT = 32;
const MAX_EV_TOTAL = 66;

/* +---------------------------------------------------------------------+ */
/* |                              Template                               | */
/* +---------------------------------------------------------------------+ */

// Pour le bien être des développeurs et des potentiels lecteurs de ce code, ce components sera découpés en diverses parties s'autogérant
// Bon j'ai peut-être menti, le code est vraiment pas très beau à lire, mais promis, j'ai fait de mon mieux
// J'ai essayé si fort, et je suis allée si loin, mais à la fin, ça n'a pas vraiment d'importance.
export default function BuilderTemplate({data, pokemons, team_id})
{
	// == Hook de traduction == //
	const { t } = useTranslation();

	// == Hook de gestion du brouillon == //
	// La ligne est bad longue, aussi longue qu'un lundi ou que rruiz qui bouh bouh bouh pour dire qu'il est pas parisien alors qu'il l'est clairement
	const { draft, isDirty, count, setName, addPokemon, updatePokemon, formateDraft, showdownFormattedDraft, removePokemon, clearAll, markSaved } = useTeamDraft(data?.team);

	// Hook d'appel à l'api
	const hookValidateTeam = useValidateTeam();
	const hookSaveTeam = useModifyTeam();
	const hookSaveTeamName = useModifyTeamName();

	// Gestion du Tableau Pokémon
	const [isTableOpen, setIsTableOpen] = useState(false);
	const closeTable = useCallback(() => setIsTableOpen(false), []);

	// Gestion des infos de Pokémon
	const [isInfoOpen, setIsInfoOpen] = useState(null);
	const closeInfo = useCallback(() => setIsInfoOpen(null), []);

	// Gestion de la modal de validation
	const [isValidModalOpen, setIsValidModalOpen] = useState(false);
	const closeValidModal = useCallback(() => setIsValidModalOpen(false), []);

	// Gestion de la modal de d'exportation et d'importation
	const [isShowdownModalOpen, setIsShowdownModalOpen] = useState(false);
	const closeShowdownModal = useCallback(() => setIsShowdownModalOpen(false), []);

	// Gestion de la recherche dans le tableau pokemon
	// Obligée de le mettre ici parceque on peut pas l'effacer pour le remettre à 0 sinon
	const [inputSearchPkmTable, setInputSearchPkmTable] = useState("");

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

	// Méthode pour ajouter un pokémon au brouillon
	const handleClick = (data) => {

		const gender = JSON.parse(data.pkm_gender);
		const abi = data.abilities[0].abi;

		const temp_data = {
			pkm_id: data.pkm_id,
			pkm_name: data.pkm_name,
			pkm_gender: gender[0],
			abi_id: abi.abi_id,
			abi_name: abi.abi_name,
			nat_id: 1,
			nat_name: 'hardy',
			attacks: [],
			evs: {
				"atk"  : 0,
				"def"  : 0,
				"pv"   : 0,
				"spatk": 0,
				"spd"  : 0,
				"spdef": 0,
			},
			types: data.types.map((item) => item.type.type_name)
		}
		addPokemon(temp_data);
		window.scrollTo({ top: 0, behavior: "smooth" });
		if (count + 1 >= 6) closeTable();
	}

	// Méthode pour valider une équipe
	const handleValidate = () => {
		const formattedDraft = formateDraft();
		
		hookValidateTeam.mutate(
			{
				data: {"pokemons": formattedDraft}
			},
			{
				onSuccess: (data) => {
					setIsValidModalOpen(data);
				},
			}
		)
	}

	// Méthode pour sauvegarder une équipe
	const handleSave = async () => {

		// Un tableau de truc qui faut faire
		const trucafaire = [];

		// Si on a des modifications, on a des trucs à faire
		if (isDirty) 
		{
			trucafaire.push(hookSaveTeam.mutateAsync({ id: team_id, data: { pokemons: formateDraft() } }));
		}
		if (data.team.team_name !== draft.team_name) {
			trucafaire.push(hookSaveTeamName.mutateAsync({ id: team_id, data: { team_name: draft.team_name } }));
		}
		if (trucafaire.length === 0) return;

		// On doit attendre qu'on ait finit tous nos trucs à faire pour avoir nos résultats
		const results = await Promise.allSettled(trucafaire);
		const errors = results.filter((r) => r.status === "rejected");

		// Selon nos résultats on affiche une réussite ou pas
		if (errors.length === 0) {
			markSaved();
			showSnackbar("success", t("teambuilder.success.modify_team"));
		} else {
			const msg = errors.map((e) => e.reason?.message).join(" / ");
			showSnackbar("error", `${t("common.just_error")}: ${msg}`);
		}
	};

	// Méthode pour afficher / fermer le tableau des pokemons
	const toggleTable = () => {
		if (isTableOpen)
		{
			closeTable();
			setInputSearchPkmTable("");
		}
		else
		{
			closeInfo();
			setIsTableOpen(true);
		}
	}

	// Méthode pour afficher / fermer les informations des pokémons
	const toggleInfo = (num_pkm) => {

		if (isInfoOpen == num_pkm)
		{
			closeInfo();
		}
		else
		{
			closeTable();
			setInputSearchPkmTable("");
			setIsInfoOpen(num_pkm);
		}
	}

	// Méthode pour gérer la suppression d'un pokemon
	const handleRemovePkm = (index) => {
		closeInfo()
		removePokemon(index);
	}

	// == Return de la vrai vue la vrai là == //
	return (
		<>
			<ButtonBar t={t} clearAll={clearAll} is_visitor={(data == null)} validate={handleValidate} showdown={setIsShowdownModalOpen} isDirty={isDirty} save={handleSave}/>
			<TeamName name={draft.team_name} setName={setName} is_visitor={(data == null)}/>

			<div className='mx-auto mt-7 mb-5 grid grid-cols-3 gap-2 md:gap-5 md:grid-cols-6'>
				{Array.from({ length: 6 }, (_, i) => (
					<PokemonSelect
						key={i}
						pkm={draft.pokemons[i] ?? null}
						index={i}
						removePokemon={handleRemovePkm}
						showTable={toggleTable}
						showPkmInfo={toggleInfo}
					/>
				))}
			</div>
			<PokemonTable pokemons={pokemons} mode={isTableOpen} handleClick={handleClick} input={inputSearchPkmTable} setInput={setInputSearchPkmTable}/>
			<PokemonInfo t={t} index={isInfoOpen} draft={draft} onClose={closeInfo} updatePokemon={updatePokemon}/>

			{/* Affichage de notifications concernant les update de team */}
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

			<ValidationModal mode={isValidModalOpen} onClose={closeValidModal}/>
			<ShowdownModal mode={isShowdownModalOpen} onClose={closeShowdownModal} exportShowdown={showdownFormattedDraft()}/>
		</>
	);
}

/* +---------------------------------------------------------------------+ */
/* |                           Sous components                           | */
/* +---------------------------------------------------------------------+ */

const PokemonInfo = ({t, index, draft, onClose, updatePokemon}) => {

	// Récupération des constantes
	const pkm_draft = draft.pokemons[index] ?? null;
	const num_pkm = pkm_draft?.pkm_id ?? null;

	// Appel des hooks avant les premiers retours
	const { data, error, isPending } = useGetAPokemon(num_pkm);
	const hookuseGetAllNatures = useGetAllNatures();

	// Gestion de la modal des items
	const [isItemModalOpen, setisItemModalOpen] = useState(false);
	const closeItemModal = useCallback(() => setisItemModalOpen(false), []);

	// Gestion de la modal des items
	const [isMoveModalOpen, setisMoveModalOpen] = useState(null);
	const closeMoveModal = useCallback(() => setisMoveModalOpen(null), []);

	// Gestion des attaques et création d'une map pour optimiser les recherches
	const movesById = useMemo(() => {
		const attacks = data?.pokemon?.attacks ?? [];
		return new Map(attacks.map(({ atk_id, atk }) => [atk_id, atk]));
	}, [data]);

	// Aucun slot sélectionné / slot vide : rien à afficher
	if (index == null || !pkm_draft) return null;
	if (isPending || hookuseGetAllNatures.isPending) return null;
	if (error) return <p>{error.message}</p>;
	if (hookuseGetAllNatures.error) return <p>{hookuseGetAllNatures.error.message}</p>;

	const pkm_data = data.pokemon;
	const lst_nature = hookuseGetAllNatures.data.natList;
	const nature = lst_nature.find((n) => String(n.nat_id) == pkm_draft.nat_id);

	// Calculs des evs restantes
	const totalEvs = Object.values(pkm_draft.evs).reduce((sum, v) => sum + v, 0);
	const remainingEvs = MAX_EV_TOTAL - totalEvs;

	// // Debug
	// console.log(pkm_draft);
	// console.log(pkm_data);
	// console.log(nature);

	// Méthodes de modification du brouillon
	const handleAbilities = (abi_id, abi_name) => {
		updatePokemon(index, { ...pkm_draft, abi_id, abi_name });
	};

	const handleItems = (obj_id, obj_name) => {
		// console.log('1. handleItems', { obj_id, obj_name, index });
		updatePokemon(index, { ...pkm_draft, obj_id, obj_name });
		closeItemModal();
	};

	const handleNature = (nat_id, nat_name) => {
		// console.log('1. handleNature', { nat_id, nat_name, index });
		updatePokemon(index, { ...pkm_draft, nat_id, nat_name });
	};

	const handleGender = (pkm_gender) => {
		// console.log('1. handleNature', { nat_id, nat_name, index });
		updatePokemon(index, { ...pkm_draft, pkm_gender });
	};

	const removeItem = () => {
		const obj_id = null;
		const obj_name = null;
		updatePokemon(index, { ...pkm_draft, obj_id, obj_name });
	}

	const addMove = (data, index_atk) => {
		const attacks = Array.from({ length: 4 }, (_, i) => pkm_draft.attacks[i] ?? null);
		attacks[index_atk] = {
			atk_id: data.atk_id,
			atk_slot: index_atk + 1,
			atk_name: data.atk_name,
		};
		updatePokemon(index, { ...pkm_draft, attacks });
	};

	const removeMove = (index_atk) => {
		const attacks = Array.from({ length: 4 }, (_, i) => pkm_draft.attacks[i] ?? null);
		attacks[index_atk] = null;
		updatePokemon(index, { ...pkm_draft, attacks });
	};

	const handleEv = (stat, value) => {
		const current = pkm_draft.evs[stat];

		// On ne peut pas dépasser 32 sur la stat, ni dépasser ce qu'il reste dans le cumul
		const allowed = Math.min(MAX_EV_PER_STAT, current + remainingEvs);
		const next = Math.max(0, Math.min(value, allowed));

		if (next === current) return;

		updatePokemon(index, {
			...pkm_draft,
			evs: { ...pkm_draft.evs, [stat]: next },
		});
	};

	// Talents normaux d'abord, talent caché en dernier (même logique que PokemonTable)
	const abilities = [...(pkm_data.abilities ?? [])].sort((a, b) => a.is_hidden - b.is_hidden);

	return (
		<div className='bg-blue4 rounded border-2 border-blue3 p-4'>

			{/* Infos de base */}
			<div className='flex gap-4'>
				<AnimatedPokemonImage pkm_name={pkm_data.pkm_name} fallback_num={pkm_data.pkm_id} class_css="" />
				<div className='flex flex-col gap-2 justify-center min-w-0'>
					<Text text={capitalizeAndSpace(pkm_data.pkm_name)} class_css="font-bold text-xl" />
					<div className='flex gap-1 sm:gap-2'>
						{pkm_draft.types.map((type) => (
							<TypeBadge key={type} type={type} class_css="type_badge" />
						))}
					</div>
					<Text text={`#${pkm_data.pkm_num} - ${capitalizeFirst(pkm_data.pkm_name)}`} class_css="text-sm opacity-70" />
					<GenderSelect gender={JSON.parse(pkm_data.pkm_gender)} actual_gender={pkm_draft.pkm_gender} handleChange={handleGender}/>
				</div>
			</div>

			<hr className='my-4 border-blue3' />

			{/* Talents possibles */}
			<h3 className='font-bold text-sm opacity-70 mb-2'>{t('teambuilder.table.abilities')}</h3>
			<ul className='grid gap-2'>
				{abilities.map(({ abi_id, abi, is_hidden }) => (
					<AbilitiesLine
						key={abi_id}
						abi={abi}
						is_hidden={is_hidden}
						is_selected={abi_id === pkm_draft.abi_id}
						onClick={() => handleAbilities(abi_id, abi.abi_name)}
					/>
				))}
			</ul>

			<h3 className='font-bold text-sm opacity-70 mt-4 mb-2'>{t('teambuilder.info.item')}</h3>
			<div className='abi_line' onClick={() => setisItemModalOpen((open) => !open)}>
				{pkm_draft.obj_id ? (
					<div className='flex items-center justify-between gap-2 w-full'>
						<div className='flex items-center gap-2'>
							<ObjectImage obj_name={pkm_draft.obj_name} class_css="w-5"/>
							{capitalizeAndSpace(pkm_draft.obj_name)}
						</div>
						<LinkButton
							label={<RxCross2 />}
							ariaLabel="Fermer"
							class_css="text-xl hover:text-error"
							onclick={(e) => {
								e.stopPropagation();
								removeItem();
							}}
						/>
					</div>
				) : (
					<>
						{t('teambuilder.info.select_item_placeholder')}
					</>
				)}
			</div>
			<ItemsModal mode={isItemModalOpen} onClose={closeItemModal} onSelect={handleItems}/>

			<h3 className='font-bold text-sm opacity-70 mt-4 mb-2'>{t('teambuilder.info.nature')}</h3>
			<NatureSelect nature_selected={pkm_draft.nat_id} onChange={handleNature} lst_nature={lst_nature}/>

			<h3 className='font-bold text-sm opacity-70 mt-4 mb-2'>{t('teambuilder.info.moves')}</h3>
			{Array.from({ length: 4 }, (_, i) => {
				const move_id = pkm_draft.attacks[i]?.atk_id ?? null;
				return (
					<MoveLine
						key={i}
						index={i}
						move={move_id != null ? movesById.get(move_id) ?? null : null}
						deleteMove={removeMove}
						onClick={setisMoveModalOpen}
					/>
				);
			})}
			<MoveModal mode={isMoveModalOpen} onClose={closeMoveModal} attacks={pkm_data.attacks} onSelect={addMove} move_learn={pkm_draft.attacks}/>

			<h3 className='font-bold text-sm opacity-70 mt-4 mb-2'>{t('teambuilder.info.stats')}</h3>

			<StatInfoLine stat_name="HP" baseStat={pkm_data.pkm_pv} evStat={pkm_draft.evs.pv} nature={nature}/>
			<StatInfoLine stat_name="attack" baseStat={pkm_data.pkm_atk} evStat={pkm_draft.evs.atk} nature={nature}/>
			<StatInfoLine stat_name="defense" baseStat={pkm_data.pkm_def} evStat={pkm_draft.evs.def} nature={nature}/>
			<StatInfoLine stat_name="attack-special" baseStat={pkm_data.pkm_spatk} evStat={pkm_draft.evs.spatk} nature={nature}/>
			<StatInfoLine stat_name="defense-special" baseStat={pkm_data.pkm_spdef} evStat={pkm_draft.evs.spdef} nature={nature}/>
			<StatInfoLine stat_name="speed" baseStat={pkm_data.pkm_spd} evStat={pkm_draft.evs.spd} nature={nature}/>

			<div className='flex items-center justify-between'>
				<h3 className='font-bold text-sm opacity-70 mt-4 mb-2'>{t('teambuilder.info.ev')}</h3>
				<p className={`text-sm mt-4 mb-2 ${remainingEvs === 0 ? 'text-yell2' : ''}`}>
					EV: {totalEvs}/{MAX_EV_TOTAL} ({remainingEvs} left)
				</p>
			</div>

			<StatRangeSelect stat_name="HP"      stat_value={pkm_draft.evs.pv}    setStatValue={(v) => handleEv('pv', v)} />
			<StatRangeSelect stat_name="Attack"  stat_value={pkm_draft.evs.atk}   setStatValue={(v) => handleEv('atk', v)} />
			<StatRangeSelect stat_name="Defense" stat_value={pkm_draft.evs.def}   setStatValue={(v) => handleEv('def', v)} />
			<StatRangeSelect stat_name="Sp. Atk" stat_value={pkm_draft.evs.spatk} setStatValue={(v) => handleEv('spatk', v)} />
			<StatRangeSelect stat_name="Sp. Def" stat_value={pkm_draft.evs.spdef} setStatValue={(v) => handleEv('spdef', v)} />
			<StatRangeSelect stat_name="Speed"   stat_value={pkm_draft.evs.spd}   setStatValue={(v) => handleEv('spd', v)} />
		</div>
	);
}

const ButtonBar = ({t, clearAll, validate, is_visitor, save, showdown, isDirty}) => {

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
					onclick={() => showdown("export")}
				/>
				{!is_visitor && (<LinkButton
					label={<><FaCircleCheck className='size-4'/> <span className="hidden md:inline">{t("teambuilder.builder_button.validate")}</span></>}
					class_css="btn-icone md:btn btn-blue-light"
					onclick={() => validate()}
				/>)}
				{!is_visitor && (<LinkButton
					label={<><IoIosSave /> <span className="hidden md:inline">{t("common.save")}</span></>}
					class_css="btn-icone md:btn btn-yell"
					disabled={!isDirty}
					onclick={() => save()}
				/>)}
			</div>
		</div>
	);

}

// Affichage et gestion du changement de nom d'ékip
const TeamName = ({name, setName, is_visitor}) => {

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
					maxLength={40}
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
				{!is_visitor && (<LinkButton
					label={<><FaPencilAlt /></>}
					class_css="btn-potiron btn-yell"
					onclick={() => setIsEditing(true)}
				/>)}
			</div>
		);
	}
}
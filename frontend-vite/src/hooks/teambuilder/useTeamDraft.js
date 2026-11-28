/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useTeamDraft.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 09:59:49 by alebaron        #+#    #+#              */
/* Updated: 2026/11/28 14:19:28 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useState, useCallback } from "react";
import { useTranslation } from 'react-i18next';
import { capitalizeFirst, capitalizeWordsAndSpace, capitalizeWordsKeepDash } from "../../utils/utils";

/* +---------------------------------------------------------------------+ */
/* |                             Constante                               | */
/* +---------------------------------------------------------------------+ */

export const MAX_POKEMON = 6;

// Vérification que les données sont bonnes
// Si 7e pokemon on le SUPPRIME (KABOOOOOM) mais normalement le front s'en occupe parceque je suis la goat
const normalize = (team) => ({
	team_name: team?.team_name ?? "New Team",
	pokemons: (team?.pokemons ?? []).slice(0, MAX_POKEMON),
});

// Nécessaire pour la traduction showdown
const EV_LABELS = {
	pv: "HP",
	atk: "Atk",
	def: "Def",
	spatk: "SpA",
	spdef: "SpD",
	spd: "Spe"
};

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

// En gros, c'est un hook pour rendre ma vie plus simple
// Il permet d'initialiser un brouillon selon la team initial et ensuite on fait que modifier le brouillon
// On peut ajouter, supprimer, modifier des pokémons et il me dit aussi si y'a plus de place etc
// La légende raconte aussi qu'il fait le chocolat chaud mais j'ai pas encore de preuve
export function useTeamDraft(initialTeam) 
{
    // === Déclarations des constantes === //

	const [draft, setDraft] = useState(() => normalize(initialTeam));
	const [baseline, setBaseline] = useState(() => JSON.stringify(normalize(initialTeam)));

    // isDirty permet de vérifier qu'il y a eu des modifications
	const isDirty = JSON.stringify(draft) !== baseline;

    // isFull permettra de bloquer mes potits boutons de sauvegarde et tout
	const isFull = draft.pokemons.length >= MAX_POKEMON;

	// Permet de verifier si la team va être full ou pas
	// C'est un peu comme isFull mais j'en avais besoin pour autre chose c:
	const count = draft.pokemons.length;

    // === Déclarations des fonctions === //

    // Modification du nom d'équipe
	const setName = useCallback((name) => {
		setDraft((d) => ({ ...d, team_name: name }));
	}, []);

	// Ajout : toujours à la suite, refusé si l'équipe est pleine
	const addPokemon = useCallback((pkm) => {
		setDraft((d) =>
			d.pokemons.length >= MAX_POKEMON ? d : { ...d, pokemons: [...d.pokemons, pkm] }
		);
	}, []);

	// Modification d'un Pokémon existant (set, objet, talent, attaques…)
	const updatePokemon = useCallback((index, pkm) => {
        setDraft((d) => ({ ...d, pokemons: d.pokemons.map((p, i) => (i === index ? pkm : p)) }));
    }, []);

	// Suppression : les suivants se décalent automatiquement
	const removePokemon = useCallback((index) => {
		setDraft((d) => ({
			...d,
			pokemons: d.pokemons.filter((_, i) => i !== index),
		}));
	}, []);

    // Tout est dans le nom hein, ça supprime tout ! KABOOOOOOOOOOOOOOOOM PEW PEW PEW PEW BRRRRRRRRRR !
	const clearAll = useCallback(() => {
		setDraft((d) => ({ ...d, pokemons: [] }));
	}, []);

	// À appeler après un save réussi
	const markSaved = useCallback(() => {
		setBaseline(JSON.stringify(draft));
	}, [draft]);

	// Permet de récupérer le draft au format attendu par le back
	const formateDraft = () => {
	
		let lst_pkm = [];

		for (let i = 0; i < draft.pokemons.length; i++) 
		{
			const pkm = draft.pokemons[i];

			const formatted_pkm = {
				"pkm_id": pkm.pkm_id,
				"gender": pkm.pkm_gender,
				"nat_id": pkm.nat_id,
				"obj_id": pkm.obj_id,
				"abi_id": pkm.abi_id,
				"evs": pkm.evs,
				"attacks": []
			}
			
			for (let j = 0; j < pkm.attacks.length; j++) {
				const attack = pkm.attacks[j];
				if (attack != null) {
					formatted_pkm.attacks.push(attack.atk_id);
				}
			}

			lst_pkm.push(formatted_pkm)
		}

		return lst_pkm;
	}

	// Permet de récupérer le draft au format attendu par showdown
	const showdownFormattedDraft = () => {
	
		let showdownFormat = [];

		for (let i = 0; i < draft.pokemons.length; i++) 
		{
			const pkm = draft.pokemons[i];
			let formatted_pkm = "";
			
			// Brut force du pseudo de urshifu :D
			if (pkm.pkm_name == "urshifu-single-strike") { formatted_pkm += `Urshifu`; }
			else { formatted_pkm += `${capitalizeWordsKeepDash(pkm.pkm_name)}`; }

			// Gestion des objets si présents
			if (pkm?.obj_id) {
				formatted_pkm += ` @ ${capitalizeWordsAndSpace(pkm.obj_name)}`
			}

			// Ajout de l'ability
			formatted_pkm += `\nAbility: ${capitalizeWordsAndSpace(pkm.abi_name)}`

			// Ajout du niveau
			formatted_pkm += `\nLevel: 50`

			// Ajout des Evs
			const parts = Object.entries(pkm.evs).filter(([, value]) => value > 0).map(([stat, value]) => `${value} ${EV_LABELS[stat] ?? stat}`);
			if (parts.length != 0) 
			{
				formatted_pkm += "\nEVs: " + parts.join(" / ");
			}
			
			// Ajout de la nature
			formatted_pkm += `\n${capitalizeFirst(pkm.nat_name)} Nature`

			// Ajout des attaques
			if (pkm?.attacks)
			{
				formatted_pkm += [...pkm.attacks]
					.sort((a, b) => a.atk_slot - b.atk_slot)
					.map((move) => `- ${capitalizeWordsAndSpace(move.atk_name)}`)
					.join("\n");
			}
			
			showdownFormat.push(formatted_pkm);
		}

		return showdownFormat.join("\n\n");
	}

	return { draft, isDirty, isFull, count, setName, addPokemon, updatePokemon, removePokemon, showdownFormattedDraft, formateDraft, clearAll, markSaved };
}
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useTeamDraft.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 09:59:49 by alebaron        #+#    #+#              */
/* Updated: 2026/11/23 15:45:42 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useState, useCallback } from "react";
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                             Constante                               | */
/* +---------------------------------------------------------------------+ */

export const MAX_POKEMON = 6;

const normalize = (team) => ({
	team_name: team?.team_name ?? "New Team",
	pokemons: (team?.pokemons ?? []).slice(0, MAX_POKEMON),
});

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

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
        console.log('2. updatePokemon', index, pkm);
        setDraft((d) => ({ ...d, pokemons: d.pokemons.map((p, i) => (i === index ? pkm : p)) }));
    }, []);

	// Suppression : les suivants se décalent automatiquement
	const removePokemon = useCallback((index) => {
		setDraft((d) => ({
			...d,
			pokemons: d.pokemons.filter((_, i) => i !== index),
		}));
	}, []);

    // Tout est dans le nom hein, ça supprime tout !
	const clearAll = useCallback(() => {
		setDraft((d) => ({ ...d, pokemons: [] }));
	}, []);

	// À appeler après un save réussi
	const markSaved = useCallback(() => {
		setBaseline(JSON.stringify(draft));
	}, [draft]);

	return { draft, isDirty, isFull, count, setName, addPokemon, updatePokemon, removePokemon, clearAll, markSaved };
}
/* *********************************************************************** */
/*                                                                         */
/*                                              :::      ::::::::          */
/* team_pokemon_check.js                       :+:      :+:    :+:          */
/*                                          +:+ +:+         +:+            */
/* By: rruiz <rruiz@student.42.fr>        +#+  +:+       +#+               */
/*                                      +#+#+#+#+#+   +#+                  */
/* Created: 2026/11/12 22:00:00 by rruiz   #+#    #+#                      */
/* Updated: 2026/11/12 22:00:00 by rruiz   ###   ########.fr              */
/*                                                                         */
/* *********************************************************************** */

import result from "./return_result.js"

// Limites imposees par les regles du jeu.
export const MAX_EV = 32
export const MAX_TEAM_SIZE = 6
export const MAX_ATTACKS = 4

// Champs d'EV presents dans pokemon_modification.
export const EV_FIELDS = [
    "pkm_ev_pv",
    "pkm_ev_atk",
    "pkm_ev_def",
    "pkm_ev_spatk",
    "pkm_ev_spdef",
    "pkm_ev_spd"
]

// Verifie que chaque EV est un entier compris entre 0 et MAX_EV.
export function evValidation(modification) {
    if (modification === null || typeof modification !== "object") {
        return result(false, 400, "Invalid field: modification is required.")
    }

    for (const field of EV_FIELDS) {
        const value = modification[field]

        if (!Number.isInteger(value) || value < 0 || value > MAX_EV) {
            return result(false, 400, `Invalid EV: ${field} must be an integer between 0 and ${MAX_EV}.`)
        }
    }

    return result(true, 200, "Valid EVs.")
}

// Verifie qu'il reste de la place dans l'equipe avant d'ajouter un pokemon.
// `modifications` correspond au tableau team.modifications deja en base.
export function teamSizeValidation(modifications) {
    if (!Array.isArray(modifications)) {
        return result(false, 400, "Invalid field: team modifications must be an array.")
    }

    if (modifications.length >= MAX_TEAM_SIZE) {
        return result(false, 409, `A team cannot contain more than ${MAX_TEAM_SIZE} pokemons.`)
    }

    return result(true, 200, "Valid team size.")
}

// Empeche d'avoir deux fois le meme pokemon dans une equipe.
export function duplicatePokemonValidation(modifications, pkmId) {
    if (!Array.isArray(modifications)) {
        return result(false, 400, "Invalid field: team modifications must be an array.")
    }

    if (!Number.isInteger(pkmId)) {
        return result(false, 400, "Invalid field: pkm_id must be an integer.")
    }

    if (modifications.some((modification) => modification.pkm_id === pkmId)) {
        return result(false, 409, "This pokemon is already in the team.")
    }

    return result(true, 200, "Pokemon is not already in the team.")
}

// Verifie la liste d'attaques d'un pokemon :
// - maximum MAX_ATTACKS attaques,
// - des ids entiers,
// - aucun doublon.
export function attacksValidation(attackIds) {
    if (!Array.isArray(attackIds)) {
        return result(false, 400, "Invalid field: attacks must be an array.")
    }

    if (attackIds.length > MAX_ATTACKS) {
        return result(false, 400, `A pokemon cannot have more than ${MAX_ATTACKS} attacks.`)
    }

    if (attackIds.some((atkId) => !Number.isInteger(atkId))) {
        return result(false, 400, "Invalid attack id, attack ids must be integers.")
    }

    if (new Set(attackIds).size !== attackIds.length) {
        return result(false, 409, "Duplicate attacks are not allowed.")
    }

    return result(true, 200, "Valid attacks.")
}

// Regroupe toutes les verifications necessaires avant d'ajouter un pokemon
// a une equipe. `modifications` est le tableau deja present en base.
export function newPokemonValidation(modifications, modification, attackIds) {
    const sizeCheck = teamSizeValidation(modifications)
    if (!sizeCheck.ok) {
        return sizeCheck
    }

    const duplicateCheck = duplicatePokemonValidation(modifications, modification?.pkm_id)
    if (!duplicateCheck.ok) {
        return duplicateCheck
    }

    const evCheck = evValidation(modification)
    if (!evCheck.ok) {
        return evCheck
    }

    const attackCheck = attacksValidation(attackIds)
    if (!attackCheck.ok) {
        return attackCheck
    }

    return result(true, 200, "Pokemon can be added to the team.")
}

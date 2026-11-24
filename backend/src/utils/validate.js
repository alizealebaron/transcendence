/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* validate.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 12:56:46 by rruiz           #+#    #+#              */
/* Updated: 2026/11/21 16:34:34 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { isProvided } from "./validators.js"
import { TEAM_SIZE } from "./teams_helper.js"

export function checkPokemonComplete(pokemon) {
    const problems = []

    if (!isProvided(pokemon.abi_id)) {
        problems.push("Ability is required.")
    }

    const attackCount = pokemon.attacks.length
    if (attackCount < 1) {
        problems.push("At least one attack is required.")
    }
    if (attackCount > 4) {
        problems.push("A pokemon cannot have more than 4 attacks.")
    }

    let possibleGenders = []
    try {
        possibleGenders = JSON.parse(pokemon.pkm.pkm_gender)
    } catch (e) {
        possibleGenders = []
    }

    const needsGender = possibleGenders.length > 1
    if (needsGender && !isProvided(pokemon.pkm_gender)) {
        problems.push("Gender is required.")
    }

    return problems
}

export function checkTeamComplete(team) {
    const errors = {}
    const teamProblems = []

    if (team.length !== TEAM_SIZE) {
        teamProblems.push("Team must contain exactly 6 pokemon.")
    }

    for (const pokemon of team) {
        const problems = checkPokemonComplete(pokemon)
        if (problems.length > 0) {
            errors[pokemon.pkm_slot] = problems
        }
    }

    const hasSlotErrors = Object.keys(errors).length > 0
    const isComplete = teamProblems.length === 0 && !hasSlotErrors

    return {isComplete, teamProblems, errors}
}
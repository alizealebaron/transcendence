/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* validate_draft.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/17 04:36:08 by rruiz           #+#    #+#              */
/* Updated: 2026/11/28 13:15:55 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { checkTeamComplete } from "../../../utils/validate.js"
import { checkPokemonsBody } from "../../../utils/teams_helper.js"

export default async function validateDraft(server) {
    server.post('/', async (request, reply) => {
        const teamDraft = request.body ?? {}

        if (teamDraft.pokemons === undefined) {
            return reply.code(400).send({isError: false, code: 400, status: "No team to validate."})
        }

        const bodyCheck = checkPokemonsBody(teamDraft.pokemons, 6)
        if (!bodyCheck.ok) {
            const response = {isError: false, code: 200, status: "Team checked."}
            response.team_is_valid = false
            response.team_errors = [bodyCheck.status]
            response.errors = []
            return response
        }

        for (const [index, pokemon] of teamDraft.pokemons.entries()) {
            pokemon.pkm_slot = index
        }

        const check = checkTeamComplete(teamDraft.pokemons)

        const response = {isError: false, code: 200, status: "Team checked."}
        response.team_is_valid = check.isComplete
        response.team_errors = check.teamProblems
        response.errors = check.errors
        return reply.code(200).send(response)
    })
}
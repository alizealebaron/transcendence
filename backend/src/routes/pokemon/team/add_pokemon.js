/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* add_pokemon.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: rruiz <rruiz@student.42.fr>               +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 12:38:03 by rruiz           #+#    #+#              */
/* Updated: 2026/11/14 15:32:40 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import prisma from "../../../lib/prisma.js"
import { pkmIdCheck, teamIdCheck } from "../../../utils/id_check.js"
import { duplicateValidator, genderValidator, abilityValidator, attacksValidator, evValidator, natureValidator, objValidator } from "../../../utils/pokemon_validator.js"
import result from "../../../utils/return_result.js"

async function validateRequest(userId, teamId, pokemons){
    const idCheck = await teamIdCheck(userId, teamId)
    if (!idCheck.ok) {
        return idCheck
    }

    if (!Array.isArray(pokemons)) {
        return result(false, 400, "pokemons must be an array.")
    }

    if (pokemons.length === 0 || pokemons.length > 6) {
        return result(false, 400, "pokemons must contain between 1 and 6 items.")
    }

    let ids = new Set()
    for (const [index, pokemon] of pokemons.entries()) {
        if (typeof pokemon !== "object" || pokemon === null || Array.isArray(pokemon)) {
            const error = result(false, 400, "Each pokemon must be an object.")
            error.errorIndex = index
            return error
        }

        if (!Number.isInteger(pokemon.pkm_id)) {
            const error = result(false, 400, "pokemon.pkm_id must be an integer.")
            error.errorIndex = index
            return error
        }
        ids.add(pokemon.pkm_id)
    }

    if (ids.size !== pokemons.length) {
        return result(false, 409, "The same Pokemon appears twice in the body.")
    }

    for (const [index, pokemon] of pokemons.entries()) {
        const check = await checkPokemon(teamId, pokemon)
        if (!check.ok) {
            check.errorIndex = index
            return check
        }
    }

    return result(true, 200, "Pokemons are valid.")
}

async function checkPokemon(teamId, pokemon) {
    const idCheck =  await pkmIdCheck(pokemon.pkm_id)
    if (!idCheck.ok) {
        return idCheck
    }

    const duplicateCheck = await duplicateValidator(teamId, pokemon.pkm_id)
    if (!duplicateCheck.ok) {
        return duplicateCheck
    }

    const genderProvided = isProvided(pokemon.gender)
    if (genderProvided) {
        const genderCheck = await genderValidator(pokemon.pkm_id, pokemon.gender)
        if (!genderCheck.ok) {
            return genderCheck
        }
    }

    const abilityProvided = isProvided(pokemon.abi_id)
    if (abilityProvided) {
        const abilityCheck = await abilityValidator(pokemon.pkm_id, pokemon.abi_id)
        if (!abilityCheck.ok) {
            return abilityCheck
        }
    }

    const attacksProvided = isProvided(pokemon.attacks)
    if (attacksProvided) {
        const attackCheck = await attacksValidator(pokemon.pkm_id, pokemon.attacks)
        if (!attackCheck.ok) {
            return attackCheck
        }
    }

    const evProvided = isProvided(pokemon.evs)
    if (evProvided) {
        const evCheck = await evValidator(pokemon.evs)
        if (!evCheck.ok) {
            return evCheck
        }
    }

    const natureProvided = isProvided(pokemon.nat_id)
    if (natureProvided) {
        const natCheck = await natureValidator(pokemon.nat_id)
        if (!natCheck.ok) {
            return natCheck
        }
    }

    const objProvided = isProvided(pokemon.obj_id)
    if (objProvided) {
        const objCheck = await objValidator(pokemon.obj_id)
        if (!objCheck.ok) {
            return objCheck
        }
    }

    return result(true, 200, "pokemon is good.")
}

// Permet de pas flag un champ manquant comme une erreur.
function isProvided(value) {
    return value !== undefined && value !== null
}

async function addPokemonsToTeam(teamId, pokemons) {
    // tx: Norme pour abreger transaction.
    let created

    try {
        created = await prisma.$transaction(async (tx) => {
            const occupiedSlots = await tx.pokemon_modification.findMany({
                where: {
                    team_id: teamId
                },
                select: {
                    pkm_slot: true
                }
            })

            const maxTeamSize = 6
            const usedSlots = new Set(occupiedSlots.map((mod) => mod.pkm_slot))
            const freeSlots = []

            for (let slot = 1; slot <= maxTeamSize; slot++) {
                if (!usedSlots.has(slot)) {
                    freeSlots.push(slot)
                }
            }

            if (freeSlots.length < pokemons.length || occupiedSlots.length + pokemons.length > maxTeamSize) {
                // Utilisation de throw pour dire que la transaction a un probleme et que les modifications doivent etre drop.
                const error = new Error('Team is full.')
                error.code = 409
                throw error
            }

            const newPokemons = []

            for (const [index, pokemon] of pokemons.entries()) {
                const data = {
                    team_id: teamId,
                    pkm_id: pokemon.pkm_id,
                    pkm_slot: freeSlots[index]
                }

                if (isProvided(pokemon.gender)) {
                    data.pkm_gender = pokemon.gender
                }
                if (isProvided(pokemon.nat_id)) {
                    data.nat_id = pokemon.nat_id
                }
                if (isProvided(pokemon.obj_id)) {
                    data.obj_id = pokemon.obj_id
                }
                if (isProvided(pokemon.abi_id)) {
                    data.abi_id = pokemon.abi_id
                }
                if (isProvided(pokemon.evs)) {
                    if (pokemon.evs.pv !== undefined) data.pkm_ev_pv = pokemon.evs.pv
                    if (pokemon.evs.atk !== undefined) data.pkm_ev_atk = pokemon.evs.atk
                    if (pokemon.evs.def !== undefined) data.pkm_ev_def = pokemon.evs.def
                    if (pokemon.evs.spatk !== undefined) data.pkm_ev_spatk = pokemon.evs.spatk
                    if (pokemon.evs.spdef !== undefined) data.pkm_ev_spdef = pokemon.evs.spdef
                    if (pokemon.evs.spd !== undefined) data.pkm_ev_spd = pokemon.evs.spd
                }

                if (Array.isArray(pokemon.attacks) && pokemon.attacks.length > 0) {
                    data.attacks = {
                        create: pokemon.attacks.map((atkId, attackIndex) => ({
                            atk_id: atkId,
                            atk_slot: attackIndex + 1
                        }))
                    }
                }

                const mod = await tx.pokemon_modification.create({
                    data,
                    include: {
                        pkm: true,
                        attacks: true
                    }
                })

                newPokemons.push(mod)
            }

            await tx.team.update({
                where: {
                    team_id: teamId
                },
                data: {
                    team_is_valid: false
                }
            })

            return newPokemons
        })
    } catch (e) {
        if (e?.code === 409) {
            return result(false, 409, "Conflict while adding pokemons.")
        }

        if (e?.code === 'P2002') {
            return result(false, 409, "Conflict while adding pokemons.")
        }

        if (e?.code === 'P2034') {
            return result(false, 409, "Conflict while adding pokemons.")
        }

        return result(false, 500, "Unexpected error while adding pokemons.")
    }

    const response = result(true, 201, "Pokemons added.")
    response.pokemons = created
    response.team_is_valid = false
    return response
}

export default async function addToTeam(server) {
    server.post('/:team_id', async (request, reply) => {
        const userId = request.user.user_id

        const teamId = Number(request.params.team_id)

        const body = request.body ?? {}

        const testRequest = await validateRequest(userId, teamId, body.pokemons)
        if (!testRequest.ok) {
            const response = {isError: !testRequest.ok, code: testRequest.code, status: testRequest.status}
            if (testRequest.errorIndex !== undefined) {
                response.errorIndex = testRequest.errorIndex
            }

            return reply.code(response.code).send(response)
        }

        const added = await addPokemonsToTeam(teamId, body.pokemons)
        if (!added.ok) {
            return reply.code(added.code).send({
                isError: true,
                code: added.code,
                status: added.status
            })
        }

        const response = {isError: !added.ok, code: added.code, status: added.status}
        response.team_id = teamId
        response.pokemons = added.pokemons
        response.team_is_valid = false
        return reply.code(response.code).send(response)
    })
}

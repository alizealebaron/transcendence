/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* resolve_turn.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 09:56:06 by rruiz           #+#    #+#              */
/* Updated: 2026/12/14 14:25:09 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import result from "../return_result.js"
import { ACTIONS, AILMENT, EVENTS, TURN_PHASE, TYPES } from "./constant.js"
import { orderActions } from "./order.js"
import { calculateDamage } from "./damage.js"
import { getWeaknessMultiplier } from "./type_charts.js"
import { applyEndOfTurnLeftovers, applyEndOfTurnOrbsAndSitrus, consumeItem, getLifeOrbRecoil, lumBerry, sitrusBerry } from "./items.js"

const STRUGGLE_MOVE = {
    name: "struggle",
    type: "normal",
    power: 50,
    category: "physical",
    accuracy: null,
    priority: 0
}

// Fonctionnement d'un tour
export function resolveTurn(battle, rng = Math.random) {
    // Recuperation des 2 joueurs parce qu'on aime le face to face
    const p1 = battle.players[0]
    const p2 = battle.players[1]
    // Si c'est pas la bonne phase ou que y'a pas une action bah on va eviter de jouer on s'attends en gros
    if (battle.phase !== TURN_PHASE.waitingActions || p1.action === null || p2.action === null) {
        return result(false, 409, "Phase is not waiting_actions or actions are missing.")
    }

    // events pour avoir des beau logs + tard
    let events = []
    const actions = buildActions(battle)
    // Recuperation de l'ordre des actions a jouer
    const order = orderActions(actions, rng)

    for (const action of order) {
        // Si l'action est un switch ou une attaque
        if (action.actionType === ACTIONS.switch) {
            executeSwitch(battle, action, events)
        } else if (action.actionType === ACTIONS.move || action.actionType === ACTIONS.struggle) {
            executeMove(battle, action, rng, events)
        }
    }

    // On fini le tour de maniere bien
    endOfTurn(battle, events)

    // Le tour c'est bien passé
    const response = result(true, 200, "Turn resolved.")
    response.events = events
    return response
}

// Phase de swtch forcé, par exemple quand un pokemon meurt ou quand dragon tail
export function resolveForcedSwitch(battle) {
    const forced = battle.players.filter((player) => player.mustSwitch)

    // J'avais mis un commentaire "A Monday" tellement c'est long, alors je vais vous accompagner le long de cette ligne qui s'avere etre tres grande et un poil relou a lire.
    if (battle.phase !== TURN_PHASE.forcedSwitch || forced.length === 0 || forced.some((player) => player.action === null || player.action.actionType !== ACTIONS.switch)) {
        return result(false, 409, "Phase is not forced_switch or forced actions are missing.")
    }

    const events = []

    // On recupere en action le switch user.
    const actions = buildActions(battle)

    // On fait les switch ducoup
    for (const action of actions) {
        executeSwitch(battle, action, events)
    }

    // on met les actions a null sinon elle seront pas remise car la fonction est seulement appelée dans un return
    for (const player of battle.players) {
        player.action = null
    }

    // On doit bien faire un tour en + ducoup
    battle.turn += 1
    battle.phase = TURN_PHASE.waitingActions

    // On tiens les logs a jour
    battle.log.push(...events)

    const response = result(true, 200, "Forced switch resolved.")
    response.events = events
    return response
}

// On choisit quoi faire selon la phase. En forced_switch on joue juste les switchs obligatoires (apres un KO (L)),
// sinon on résout un tour normal avec les attaques / switchs libres.
export function resolveBattle(battle, rng = Math.random) {
    if (battle.phase === TURN_PHASE.forcedSwitch) {
        return resolveForcedSwitch(battle)
    }

    return resolveTurn(battle, rng)
}

// Transforme les choix en action utilisable.
function buildActions(battle) {
    const actions = []

    // La c'est ecrit donc t'es un grand bonhomme pour comprendre solo gamin
    for (const player of battle.players) {
        if (player.action === null) continue

        const choice = player.action
        const activePkm = player.team[player.activeIndex]

        const action = {
            actionType: choice.actionType,
            player,
            pokemon: activePkm
        }

        if (choice.actionType === ACTIONS.move) {
            action.slot = choice.slot
            // Seule ligne que j'explique, on recupere l'attaque que le joueur veux faire
            action.move = activePkm.moves.find(m => m.slot === choice.slot)
        } else if (choice.actionType === ACTIONS.struggle) {
            action.move = STRUGGLE_MOVE
        } else {
            action.toIndex = choice.toIndex
            action.target = player.team[choice.toIndex]
        }

        actions.push(action)
    }

    return actions
}

// Fait un switch de pokemon
function executeSwitch(battle, action, events) {
    const player = action.player
    const fromIndex = player.activeIndex
    const outgoing = player.team[fromIndex]
    const incoming = player.team[action.toIndex]

    player.activeIndex = action.toIndex
    player.mustSwitch = false

    events.push({
        turn: battle.turn,
        type: EVENTS.switch,
        userId: player.userId,
        username: player.name,
        fromIndex,
        toIndex: action.toIndex,
        outgoing: outgoing?.name ?? null,
        incoming: incoming.name
    })
}

// Fait une attaque
function executeMove(battle, action, rng, events) {
    const attacker = action.pokemon
    const move = action.move

    // On recupere l'autre joueur pour recup son pokemon actif
    let otherPlayer
    for (const player of battle.players) {
        if (player !== action.player) {
            otherPlayer = player
            break
        }
    }
    const defender = otherPlayer.team[otherPlayer.activeIndex]

    // Si le pokemon est mort, bah il peux pas attaquer 
    if (attacker.isFainted) {
        events.push({
            turn: battle.turn,
            type: EVENTS.skipped,
            userId: action.player.userId,
            username: action.player.name,
            attacker: attacker.name,
            targetUserId: otherPlayer.userId,
            targetUsername: otherPlayer.name,
            reason: "fainted"
        })
        return
    }

    // Si la cible est deja KO (cas d'une action plus lente), on skip.
    if (defender.isFainted) {
        events.push({
            turn: battle.turn,
            type: EVENTS.skipped,
            userId: action.player.userId,
            username: action.player.name,
            attacker: attacker.name,
            targetUserId: otherPlayer.userId,
            targetUsername: otherPlayer.name,
            reason: "target_fainted"
        })
        return
    }

    if (attacker.status === AILMENT.paralysis && rng() < 0.125) {
        events.push({
            turn: battle.turn,
            type: EVENTS.skipped,
            userId: action.player.userId,
            username: action.player.name,
            attacker: attacker.name,
            target: defender.name,
            targetUserId: otherPlayer.userId,
            targetUsername: otherPlayer.name,
            move: move.name,
            reason: "paralysis"
        })
        return
    }

    if (attacker.status === AILMENT.sleep) {
        const turnsAsleep = attacker.statusTurns ?? 0

        // Tour 1: sommeil obligatoire.
        if (turnsAsleep === 0) {
            attacker.statusTurns = 1
            events.push({
                turn: battle.turn,
                type: EVENTS.skipped,
                userId: action.player.userId,
                username: action.player.name,
                attacker: attacker.name,
                target: defender.name,
                targetUserId: otherPlayer.userId,
                targetUsername: otherPlayer.name,
                move: move.name,
                reason: "sleep"
            })
            return
        }

        // Tour 2: 1/3 de chance de se réveiller.
        if (turnsAsleep === 1 && rng() >= 1 / 3) {
            attacker.statusTurns = 2
            events.push({
                turn: battle.turn,
                type: EVENTS.skipped,
                userId: action.player.userId,
                username: action.player.name,
                attacker: attacker.name,
                target: defender.name,
                targetUserId: otherPlayer.userId,
                targetUsername: otherPlayer.name,
                move: move.name,
                reason: "sleep"
            })
            return
        }

        // Tour 2 ou Tour 3: Réveil.
        attacker.status = null
        attacker.statusTurns = 0
        events.push({
            turn: battle.turn,
            type: EVENTS.status,
            userId: action.player.userId,
            username: action.player.name,
            pokemon: attacker.name,
            targetUserId: action.player.userId,
            targetUsername: action.player.name,
            status: AILMENT.sleep,
            effectApplied: false,
            reason: "wake"
        })
        // Pas de return ici, si on se reveille on attaque. (c'est surtout une note pour moi (rruiz) parce que je suis un peu con)
    }

    // La Lutte n'a pas de PP a decompter.
    let isStruggle = true
    if (action.actionType !== ACTIONS.struggle) {
        // Si on attaque bah on perd un pp
        isStruggle = false
        move.pp -= 1
    }

    if (move.accuracy !== null && (rng() * 100) > move.accuracy) {
        events.push({
            turn: battle.turn,
            type: EVENTS.move,
            userId: action.player.userId,
            username: action.player.name, 
            attacker: attacker.name,
            target: defender.name,
            targetUserId: otherPlayer.userId,
            targetUsername: otherPlayer.name,
            move: move.name,
            miss: true
        })
        return
    }

    // Calcule de si ça va crit ou non
    const isCrit = rng() < 1 / 24

    // On recupere les degats et tout ce qu'il implique
    const { outcome, amount, effectiveness, isCrit: crit, reason, item } = calculateDamage(attacker, move, defender, { rng, isCrit }, isStruggle)

    if (item?.gemConsumed) {
        consumeItem(attacker)
        events.push({
            turn: battle.turn,
            type: EVENTS.item,
            userId: action.player.userId,
            username: action.player.name,
            pokemon: attacker.name,
            targetUserId: action.player.userId,
            targetUsername: action.player.name,
            item: item.gemConsumed,
            reason: "gem"
        })
    }
    if (item?.berryConsumed) {
        consumeItem(defender)
        events.push({
            turn: battle.turn,
            type: EVENTS.item,
            userId: otherPlayer.userId,
            username: otherPlayer.name,
            pokemon: defender.name,
            targetUserId: otherPlayer.userId,
            targetUsername: otherPlayer.name,
            item: item.berryConsumed,
            reason: "resist-berry"
        })
    }

    const hpBefore = defender.hp
    if (outcome === "damage") {
        defender.hp = Math.max(0, defender.hp - amount)
    }

    const damageDealt = hpBefore - defender.hp
    const attackerHpBefore = attacker.hp
    let heal = 0

    if (action.actionType === ACTIONS.move && !attacker.isFainted) {
        if (typeof move.atk_drain === "number" && move.atk_drain !== 0 && damageDealt > 0) {
            // Drain basé sur les PV réellement perdus.
            heal = Math.floor(damageDealt * (move.atk_drain / 100))
        } else if (typeof move.atk_healing === "number" && move.atk_healing !== 0) {
            // Soin en % des PV max.
            heal = Math.floor(attacker.maxHp * (move.atk_healing / 100))
        }

        if (heal !== 0) {
            attacker.hp = Math.min(attacker.maxHp, attacker.hp + heal)
            heal = attacker.hp - attackerHpBefore
        }
    }

    events.push({
        turn: battle.turn,
        type: EVENTS.move,
        userId: action.player.userId,
        username: action.player.name,
        attacker: attacker.name,
        target: defender.name,
        targetUserId: otherPlayer.userId,
        targetUsername: otherPlayer.name, 
        move: move.name,
        outcome,
        amount,
        hpBefore,
        hpAfter: defender.hp,
        maxHp: defender.maxHp,
        effectiveness: effectiveness ?? null,
        isCrit: crit,
        reason: reason ?? null
    })

    if (heal !== 0) {
        events.push({
            turn: battle.turn,
            type: EVENTS.heal,
            userId: action.player.userId,
            username: action.player.name,
            pokemon: attacker.name,
            targetUserId: action.player.userId,
            amount: heal,
            hpBefore: attackerHpBefore,
            hpAfter: attacker.hp,
            maxHp: attacker.maxHp
        })
    }

    const lifeOrbRecoil = (item?.lifeOrb && !isStruggle) ? getLifeOrbRecoil(attacker, damageDealt) : 0
    if (lifeOrbRecoil > 0 && !attacker.isFainted) {
        const recoilHpBefore = attacker.hp
        attacker.hp = Math.max(0, attacker.hp - lifeOrbRecoil)

        events.push({
            turn: battle.turn,
            type: EVENTS.recoil,
            userId: action.player.userId,
            username: action.player.name,
            pokemon: attacker.name,
            targetUserId: action.player.userId,
            amount: recoilHpBefore - attacker.hp,
            hpBefore: recoilHpBefore,
            hpAfter: attacker.hp,
            maxHp: attacker.maxHp,
            reason: "life-orb"
        })
    }

    // Sitrus Berry (défenseur après dégâts, attaquant après drain/recul)
    sitrusBerry(defender, events, battle.turn, otherPlayer.userId, otherPlayer.name)
    sitrusBerry(attacker, events, battle.turn, action.player.userId, action.player.name)

    if (attacker.hp <= 0 && !attacker.isFainted) {
        attacker.hp = 0
        attacker.isFainted = true
        action.player.mustSwitch = true

        events.push({
            turn: battle.turn,
            type: EVENTS.faint,
            userId: action.player.userId,
            username: action.player.name,
            pokemon: attacker.name
        })
    }

    if (defender.hp <= 0 && !defender.isFainted) {
        defender.hp = 0
        defender.isFainted = true
        otherPlayer.mustSwitch = true

        events.push({
            turn: battle.turn,
            type: EVENTS.faint,
            userId: otherPlayer.userId,
            username: otherPlayer.name,
            pokemon: defender.name
        })
    }

    resolveStatus(battle, action, otherPlayer, move, attacker, defender, outcome, rng, events)
    lumBerry(defender, events, battle.turn, otherPlayer.userId, otherPlayer.name)

    if (action.actionType === ACTIONS.struggle && !attacker.isFainted) {
        const recoil = Math.max(1, Math.floor(attacker.maxHp / 4))
        const recoilHpBefore = attacker.hp
        attacker.hp = Math.max(0, attacker.hp - recoil)

        events.push({
            turn: battle.turn,
            type: EVENTS.recoil,
            userId: action.player.userId,
            username: action.player.name,
            pokemon: attacker.name,
            targetUserId: action.player.userId,
            amount: recoilHpBefore - attacker.hp,
            hpBefore: recoilHpBefore,
            hpAfter: attacker.hp,
            maxHp: attacker.maxHp
        })

        if (attacker.hp <= 0) {
            attacker.hp = 0
            attacker.isFainted = true
            action.player.mustSwitch = true

            events.push({
                turn: battle.turn,
                type: EVENTS.faint,
                userId: action.player.userId,
                username: action.player.name,
                pokemon: attacker.name
            })
        }

        sitrusBerry(attacker, events, battle.turn, action.player.userId, action.player.name)
    }
}

// Combien de pokemon reste-t-il en vie au joueur ?
function checkAlivePokemon(player) {
    let alive = 0
    for (const pokemon of player.team) {
        if (!pokemon.isFainted) {
            alive += 1
        }
    }
    return alive
}

// Finir le tour
function endOfTurn(battle, events) {
    const p1 = battle.players[0]
    const p2 = battle.players[1]

    // Effets de fin de tour seulement si le combat n'est pas déjà terminé.
    const battleOver = checkAlivePokemon(p1) === 0 || checkAlivePokemon(p2) === 0
    if (!battleOver) {
        applyEndOfTurnLeftovers(battle, events)
        applyEndOfTurnStatus(battle, events)
        applyEndOfTurnOrbsAndSitrus(battle, events)
    }

    // Recuperation des 2 joueurs et de leur nombre de pokemon en vie
    const aliveP1 = checkAlivePokemon(p1)
    const aliveP2 = checkAlivePokemon(p2)

    // Si un des 2 joueurs n'as plus de pokemons en vie 
    if (aliveP1 === 0 || aliveP2 === 0) {
        // On met fin au combat
        battle.phase = TURN_PHASE.finished

        // Est ce que c'est un draw ?
        if (aliveP1 === aliveP2) {
            const lifeOrbKo = [...events].reverse().find((e) => e.type === EVENTS.recoil && e.reason === "life-orb")
            if (lifeOrbKo) {
                const winner = p1.userId === lifeOrbKo.userId ? p1 : p2
                battle.winner = winner.userId
                events.push({
                    turn: battle.turn,
                    type: EVENTS.win,
                    victory: winner.userId,
                    username: winner.name,
                    reason: "ko"
                })
            } else {
                events.push({
                    turn: battle.turn,
                    type: EVENTS.draw,
                    isDraw: true
                })
            }
        } else {
            // Si c'est pas un draw, c'est que un des 2 loustiques a win, il est tellement Ka-Chow
            const winner = aliveP1 > 0 ? p1 : p2
            battle.winner = winner.userId
            events.push({
                turn: battle.turn,
                type: EVENTS.win,
                victory: winner.userId,
                username: winner.name,
                reason: "ko"
            })
        }
    } else if (p1.mustSwitch || p2.mustSwitch) {
        // Si un des 2 est obligé de Nintendo switch, on passe en phase de switch
        battle.phase = TURN_PHASE.forcedSwitch
    } else {
        // Sinon le tour est fini donc on passe au suivant et voila zou!
        battle.turn += 1
        battle.phase = TURN_PHASE.waitingActions
    }

    // ...et on oublie pas de reset leur action, ce serais bete d'attaquer en boucle nn ?
    for (const player of battle.players) {
        player.action = null
    }

    // ...et on met dans les logs ce qui c'est passé
    battle.log.push(...events)
}

function resolveStatus(battle, action, otherPlayer, move, attacker, defender, outcome, rng, events) {
    if (outcome === "immune") return
    if (!Object.values(AILMENT).includes(move.ailment)) return
    if (defender.hp <= 0 || defender.isFainted) return
    if (defender.status !== null) return
    if (move.category === "status" && getWeaknessMultiplier(move.type, defender.types) === 0) {
        pushStatusEvent(battle, action, otherPlayer, defender, move.ailment, false, "type", events)
        return
    }

    let status = null
    let reason = null
    switch (move.ailment) {
        case AILMENT.burn:
            if (defender.types.includes(TYPES.fire)) reason = "type"
            else if ([41, 199, 270, 213, 273].includes(defender.abiId)) reason = "ability"
            else status = AILMENT.burn
            break

        case AILMENT.freeze:
            if (defender.types.includes(TYPES.ice)) reason = "type"
            else if ([40, 213].includes(defender.abiId)) reason = "ability"
            else status = AILMENT.freeze
            break

        case AILMENT.poison:
            const hasCorrosion = attacker.abiId === 212
            if (!hasCorrosion && (defender.types.includes(TYPES.poison) || defender.types.includes(TYPES.steel))) reason = "type"
            else if ([17, 257, 213].includes(defender.abiId)) reason = "ability"
            else status = AILMENT.poison
            break

        case AILMENT.paralysis:
            if (defender.types.includes(TYPES.electric)) reason = "type"
            else if ([7, 213].includes(defender.abiId)) reason = "ability"
            else status = AILMENT.paralysis
            break

        case AILMENT.sleep:
            if ([15, 72, 213].includes(defender.abiId)) reason = "ability"
            else status = AILMENT.sleep
            break

        default:
            return
    }

    if (reason !== null) {
        if (move.category === "status") {
            pushStatusEvent(battle, action, otherPlayer, defender, move.ailment, false, reason, events)
        }
        return
    }

    const chance = move.ailment_chance || move.effect_prob || 0
    if (chance <= 0) return
    if (rng() * 100 >= chance) return

    defender.status = status
    defender.statusTurns = 0

    pushStatusEvent(battle, action, otherPlayer, defender, status, true, null, events)
}

function pushStatusEvent(battle, action, otherPlayer, defender, ailment, applied, reason, events) {
    events.push({
        turn: battle.turn,
        type: EVENTS.status,
        userId: action.player.userId,
        username: action.player.name,
        attacker: action.pokemon.name,
        target: defender.name,
        targetUserId: otherPlayer.userId,
        targetUsername: otherPlayer.name,
        status: ailment,
        effectApplied: applied,
        reason: reason
    })
}

function applyEndOfTurnStatus(battle, events) {
    for (const player of battle.players) {
        const pokemon = player.team[player.activeIndex]

        if (pokemon === undefined || pokemon.isFainted) continue

        const residualDamage = getResidualDamage(pokemon)
        if (residualDamage <= 0) continue

        const beforeHp = pokemon.hp
        pokemon.hp = Math.max(0, pokemon.hp - residualDamage)

        events.push({
            turn: battle.turn,
            type: EVENTS.statusDamage,
            userId: player.userId,
            username: player.name,
            pokemon: pokemon.name,
            targetUserId: player.userId,
            targetUsername: player.name,
            status: pokemon.status,
            hpBefore: beforeHp,
            hpAfter: pokemon.hp,
            maxHp: pokemon.maxHp,
            amount: beforeHp - pokemon.hp
        })

        if (pokemon.hp <= 0 && !pokemon.isFainted) {
            pokemon.hp = 0
            pokemon.isFainted = true
            player.mustSwitch = true

            events.push({
                turn: battle.turn,
                type: EVENTS.faint,
                userId: player.userId,
                username: player.name,
                pokemon: pokemon.name
            })
        }
    }
}

function getResidualDamage(pokemon) {
    switch (pokemon.status) {
        case AILMENT.burn:
            return Math.max(1, Math.floor(pokemon.maxHp / 16))
        case AILMENT.freeze:
            return Math.max(1, Math.floor(pokemon.maxHp / 16))
        case AILMENT.poison:
            return Math.max(1, Math.floor(pokemon.maxHp / 8))
        default:
            return 0
    }
}

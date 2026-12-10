/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battle_packets.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 14:16:52 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 17:40:30 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { getBattleByUser, handleAction, removeBattle, finishBattle, getBattle } from "../../utils/battle/battle.js"
import { ACTIONS, EVENTS, TURN_PHASE } from "../../utils/battle/constant.js"
import { buildStatePackets, buildUpdatePackets } from "../../utils/battle/packets.js"
import { isOnline } from "../../utils/connections.js"
import { errorBattlePacket, sendPacket, sendToUser } from "../../utils/send.js"

// Temps laisse a un joueur deconnecte pour revenir avant de perdre le combat.
const DISCONNECT_GRACE_MS = 60_000 * 0.5
const TURN_TIMEOUT_MS = 60_000 * 0.1
const MAX_TIMEOUTS = 3
const K = 20

export async function handleBattleActionPacket(socket, packet) {
    const choice = {
        actionType: packet.actionType,
        slot: packet.slot ?? null,
        toIndex: packet.toIndex ?? null
    }

    const handled = handleAction(socket.user_id, choice)
    if (!handled.ok) {
        sendPacket(socket, errorBattlePacket(handled.code, handled.status))
        return
    }

    // Une vraie action remet le compteur de timeouts a zero.
    const player = handled.battle.players.find((candidate) => candidate.userId === socket.user_id)
    if (player !== undefined) {
        player.turnTimeout = 0
    }

    if (!handled.resolved) {
        sendBattlePackets(buildStatePackets(handled.battle))
        return
    }

    await settleHandledAction(handled)
}

async function settleHandledAction(handled) {
    if (handled.finished) {
        const winnerPlayer = handled.battle.players.find(
            (player) => player.userId === handled.battle.winner
        ) ?? null

        const winEvent = handled.events.find((event) => event.type === "win")
        const drawEvent = handled.events.find((event) => event.type === "draw")
        const reason = winEvent?.reason ?? (drawEvent ? "draw" : "ko")

        await endBattle(handled.battle, winnerPlayer, reason, handled.events)
        return
    }

    startTurnTimer(handled.battle)
    sendBattlePackets(buildUpdatePackets(handled.battle, handled.events))
}

export async function handleBattleStatePacket(socket) {
    const foundBattle = getBattleByUser(socket.user_id)
    if (!foundBattle.ok) {
        sendPacket(socket, errorBattlePacket(foundBattle.code, foundBattle.status))
        return
    }

    sendStateToSocket(socket, foundBattle.battle)
}

function sendBattlePackets(packets) {
    for (const entry of packets) {
        sendToUser(entry.userId, entry.packet)
    }
}

export function sendBattleState(socket) {
    const foundBattle = getBattleByUser(socket.user_id)
    if (!foundBattle.ok) {
        return
    }

    sendStateToSocket(socket, foundBattle.battle)
}

function sendStateToSocket(socket, battle) {
    const packets = buildStatePackets(battle)
    const entry = packets.find((packet) => packet.userId === socket.user_id)
    if (entry === undefined) {
        return
    }

    sendPacket(socket, entry.packet)
}

export async function handleBattleForfeit(socket) {
    const foundBattle = getBattleByUser(socket.user_id)
    if (!foundBattle.ok) {
        sendPacket(socket, errorBattlePacket(foundBattle.code, foundBattle.status))
        return
    }

    let oppo
    if (socket.user_id === foundBattle.battle.players[0].userId) {
        oppo = foundBattle.battle.players[1]
    } else {
        oppo = foundBattle.battle.players[0]
    }

    await endBattle(foundBattle.battle, oppo, "forfeit")
}

export async function endBattle(battle, winnerPlayer, reason, events = null) {
    const finalEvents = events ?? finishBattle(battle, winnerPlayer, reason)
    if (finalEvents.length === 0) {
        return
    }

    clearTurnTimer(battle)

    sendBattlePackets(buildUpdatePackets(battle, finalEvents))

    // On libere les joueurs avant d'interagir avec la db pour ne pas les bloquer si elle est indisponible.
    removeBattle(battle.id)

    const winnerUserId = winnerPlayer?.userId ?? battle.winner
    const loserPlayer = battle.players.find((player) => player.userId !== winnerUserId)
    const isDraw = reason === "draw" || !Number.isInteger(winnerUserId) || loserPlayer === undefined

    if (isDraw) {
        // Besoin calcul elo quand draw
        return
    }

    let prisma
    try {
        // prisma n'est chargé que quand une game doit vraiment etre sauvegardee.
        ({ default: prisma } = await import("../../lib/prisma.js"))
    } catch (e) {
        console.error("Failed to load prisma:", e)
        return
    }

    try {
        await prisma.$transaction(async (tx) => {
            const battleRow = await tx.battle.create({
                data: {
                    bat_date: new Date(),
                    bat_winner_id: winnerUserId
                }
            })

            await tx.link_user_bat.create({
                data: {
                    user_id_winner: winnerUserId,
                    user_id_looser: loserPlayer.userId,
                    bat_id: battleRow.bat_id
                }
            })

            if (battle.isRanked) {
                const winner = await tx.user_showdown.findUnique({
                    where: {
                        user_id: winnerUserId
                    },
                    select: {
                        user_elo: true,
                        user_win: true,
                        user_loose: true
                    }
                })
                const loser = await tx.user_showdown.findUnique({
                    where: {
                        user_id: loserPlayer.userId
                    },
                    select: {
                        user_elo: true,
                        user_win: true,
                        user_loose: true
                    }
                })

                // Un des 2 joueurs est introuvables pour une raison obscure.
                if (!winner || !loser) {
                    return
                }

                const eloGain = 1 / (1 + 10 ** ((loser.user_elo - winner.user_elo) / 400))
                const delta = Math.round(K * (1 - eloGain))

                await tx.user_showdown.update({
                    where: {
                        user_id: winnerUserId
                    },
                    data: {
                        user_win: winner.user_win + 1,
                        user_elo: winner.user_elo + delta
                    }
                })

                await tx.user_showdown.update({
                    where: {
                        user_id: loserPlayer.userId
                    },
                    data: {
                        user_loose: loser.user_loose + 1,
                        user_elo: Math.max(0, loser.user_elo - delta)
                    }
                })
            }
        })
    } catch (e) {
        console.error("Failed to persist battle:", battle.id, e)
    }
}

export function handleBattleDisconnect(userId) {
    const found = getBattleByUser(userId)
    if (!found.ok) {
        return
    }

    const battle = found.battle
    const player = battle.players.find((p) => p.userId === userId)
    const opponent = battle.players.find((p) => p.userId !== userId)
    if (player === undefined || opponent === undefined) {
        return
    }

    player.disconnectedAt = Date.now()

    // Un timer tourne deja : on garde la meme echeance pour les deux joueurs.
    if (battle.disconnectTimer) {
        return
    }

    startDisconnectTimer(battle)
    sendToUser(opponent.userId, {
        type: "BATTLE_OPPONENT_DISCONNECTED",
        battleId: battle.id,
        userId: userId,
        deadline: battle.disconnectDeadline
    })
}

export function handleBattleReconnect(socket) {
    const found = getBattleByUser(socket.user_id)
    if (!found.ok) {
        return
    }

    const battle = found.battle
    const player = battle.players.find((p) => p.userId === socket.user_id)
    if (player === undefined) {
        return
    }

    const wasDisconnected = player.disconnectedAt !== null
    player.disconnectedAt = null

    const otherDisconnected = battle.players.some(
        (p) => p.userId !== socket.user_id && p.disconnectedAt
    )

    if (!wasDisconnected) {
        if (!otherDisconnected) {
            clearDisconnectTimer(battle)
        }
        return
    }

    if (otherDisconnected) {
        startDisconnectTimer(battle)
    } else {
        clearDisconnectTimer(battle)
    }

    const opponent = battle.players.find((p) => p.userId !== socket.user_id)
    if (opponent !== undefined) {
        sendToUser(opponent.userId, {
            type: "BATTLE_OPPONENT_RECONNECTED",
            battleId: battle.id,
            userId: socket.user_id
        })
    }
}

function clearDisconnectTimer(battle) {
    if (battle.disconnectTimer) {
        clearTimeout(battle.disconnectTimer)
        battle.disconnectTimer = null
    }
    battle.disconnectDeadline = null
}

function startDisconnectTimer(battle) {
    clearDisconnectTimer(battle)
    battle.disconnectDeadline = Date.now() + DISCONNECT_GRACE_MS

    try {
        battle.disconnectTimer = setTimeout(async () => {
            battle.disconnectTimer = null
            battle.disconnectDeadline = null

            const stillDisconnected = battle.players.filter(
                (p) => p.disconnectedAt && !isOnline(p.userId)
            )
            if (stillDisconnected.length === 0) {
                return
            }

            const current = getBattleByUser(stillDisconnected[0].userId)
            if (!current.ok || current.battle.id !== battle.id) {
                return
            }

            // Les deux joueurs sont partis : on libere le combat sans designer de vainqueur.
            if (stillDisconnected.length === battle.players.length) {
                removeBattle(battle.id)
                return
            }

            const loser = stillDisconnected[0]
            const winner = battle.players.find((p) => p.userId !== loser.userId)
            if (winner === undefined) {
                return
            }

            await endBattle(battle, winner, "disconnected")
        }, DISCONNECT_GRACE_MS)
        battle.disconnectTimer.unref?.()
    } catch (e) {
        clearDisconnectTimer(battle)
    }
}


function clearTurnTimer(battle) {
    if (battle.turnTimer) {
        clearTimeout(battle.turnTimer)
        battle.turnTimer = null
    }
    battle.deadline = null
}

export function startTurnTimer(battle) {
    clearTurnTimer(battle)

    if (battle.phase === TURN_PHASE.finished) {
        return
    }

    battle.deadline = Date.now() + TURN_TIMEOUT_MS

    try {
        battle.turnTimer = setTimeout(async () => {
            battle.turnTimer = null
            battle.deadline = null

            try {
                await handleTurnTimeout(battle)
            } catch (e) {
                removeBattle(battle.id)
            }
        }, TURN_TIMEOUT_MS)
        battle.turnTimer.unref?.()
    } catch (e) {
        clearTurnTimer(battle)
    }
}

async function handleTurnTimeout(battle) {
    const current = getBattle(battle.id)
    if (!current.ok || current.battle !== battle) {
        return
    }

    if (battle.phase !== TURN_PHASE.waitingActions && battle.phase !== TURN_PHASE.forcedSwitch) {
        return
    }

    let missing
    if (battle.phase === TURN_PHASE.waitingActions) {
        missing = battle.players.filter((player) => player.action === null)
    } else {
        missing = battle.players.filter((player) => player.mustSwitch && player.action === null)
    }

    if (missing.length === 0) {
        console.error("Turn timeout without missing actions:", battle.id)
        return
    }

    for (const player of missing) {
        player.turnTimeout = (player.turnTimeout ?? 0) + 1
    }

    const overLimit = missing.filter((player) => player.turnTimeout >= MAX_TIMEOUTS)

    // Les deux joueurs ont trop timeout en meme temps : no-contest.
    if (overLimit.length === missing.length && overLimit.length > 1) {
        await endBattle(battle, null, "draw", buildDrawEvents(battle))
        return
    }

    if (overLimit.length > 0) {
        await forfeitPlayer(battle, overLimit[0])
        return
    }

    let lastHandled = null

    for (const player of missing) {
        const autoAction = buildAutoAction(battle, player)
        if (autoAction === null) {
            await forfeitPlayer(battle, player)
            return
        }

        const handled = handleAction(player.userId, autoAction)
        if (!handled.ok) {
            if (!getBattle(battle.id).ok) {
                return
            }
            await forfeitPlayer(battle, player)
            return
        }

        lastHandled = handled
    }

    if (lastHandled === null) {
        return
    }

    if (!lastHandled.resolved) {
        console.error("Turn timeout could not resolve battle:", battle.id)
        const stuck = battle.players.find((player) => {
            if (battle.phase === TURN_PHASE.waitingActions) {
                return player.action === null
            }
            return player.mustSwitch && player.action === null
        })
        if (stuck !== undefined) {
            await forfeitPlayer(battle, stuck)
        } else {
            removeBattle(battle.id)
        }
        return
    }

    await settleHandledAction(lastHandled)
}

export function buildAutoAction(battle, player) {
    const active = player.team[player.activeIndex]

    if (battle.phase === TURN_PHASE.waitingActions) {
        if (active === undefined || active.isFainted) {
            return null
        }

        const move = active.moves.find(
            (candidate) => Number.isInteger(candidate.slot) && candidate.pp > 0
        )

        if (move !== undefined) {
            return { actionType: ACTIONS.move, slot: move.slot }
        }

        return { actionType: ACTIONS.struggle }
    }

    if (battle.phase === TURN_PHASE.forcedSwitch) {
        const toIndex = player.team.findIndex(
            (pokemon, index) => index !== player.activeIndex && !pokemon.isFainted
        )

        if (toIndex === -1) {
            return null
        }

        return { actionType: ACTIONS.switch, toIndex }
    }

    return null
}

async function forfeitPlayer(battle, loser) {
    const winner = battle.players.find((player) => player.userId !== loser.userId)
    if (winner === undefined) {
        removeBattle(battle.id)
        return
    }

    await endBattle(battle, winner, "timeout")
}

function buildDrawEvents(battle) {
    battle.phase = TURN_PHASE.finished
    battle.winner = null

    for (const player of battle.players) {
        player.action = null
    }

    const event = {
        turn: battle.turn,
        type: EVENTS.draw,
        isDraw: true,
        reason: "timeout"
    }
    battle.log.push(event)
    return [event]
}

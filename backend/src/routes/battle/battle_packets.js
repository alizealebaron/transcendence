/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* battle_packets.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/26 14:16:52 by rruiz           #+#    #+#              */
/* Updated: 2026/12/09 13:11:30 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { getBattleByUser, handleAction, removeBattle, finishBattle } from "../../utils/battle/battle.js"
import { buildStatePackets, buildUpdatePackets } from "../../utils/battle/packets.js"
import { isOnline } from "../../utils/connections.js"
import { errorBattlePacket, sendPacket, sendToUser } from "../../utils/send.js"

// Temps laisse a un joueur deconnecte pour revenir avant de perdre le combat.
const DISCONNECT_GRACE_MS = 30_000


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
    
    if (!handled.resolved) {
        sendBattlePackets(buildStatePackets(handled.battle))
        return
    }

    if (handled.finished) {
        const winnerPlayer = handled.battle.players.find(
            (player) => player.userId === handled.battle.winner
        ) ?? null

        const winEvent = handled.events.find((event) => event.type === "win")
        const reason = winEvent?.reason ?? "ko"

        await endBattle(handled.battle, winnerPlayer, reason, handled.events)
        return
    }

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

    sendBattlePackets(buildUpdatePackets(battle, finalEvents))

    // On libere les joueurs avant d'interagir avec la db pour ne pas les bloquer si elle est indisponible.
    removeBattle(battle.id)

    const winnerUserId = winnerPlayer?.userId ?? battle.winner
    if (!Number.isInteger(winnerUserId)) {
        return
    }

    const loserPlayer = battle.players.find((player) => player.userId !== winnerUserId)
    if (loserPlayer === undefined) {
        return
    }

    let prisma
    try {
        // prisma n'est chargé que quand une bataille doit vraiment etre sauvegardee.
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

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* challenge_packets.js                              :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/28 10:29:39 by rruiz           #+#    #+#              */
/* Updated: 2026/11/28 14:34:10 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import { errorPacket, sendPacket } from "../../utils/send.js"
import { idCheck } from "../../utils/id_check.js"
import getFriendRelation from "../../utils/get_relation.js"
import { FriendStatut } from "../../../ORM/generated/prisma/index.js"
import { isOnline } from "../../utils/connections.js"
import { isInBattle } from "../../utils/battle/battle.js"
import { createChallenge, getOutgoing } from "../../utils/battle/challenge/challenge.js"
import { teamCheckForChallenge } from "../../utils/battle/challenge/team_check.js"

export async function handleChallengePackets(socket, packet) {
    const fromId = socket.user_id
    if (!Number.isInteger(packet.to)) {
        sendPacket(socket, errorPacket(400, "packet.to must be an integer"))
        return
    }

    if (packet.to === fromId) {
        sendPacket(socket, errorPacket(400, "You cannot challenge yourself."))
        return
    }

    const idToCheck = await idCheck(packet.to)
    if (!idToCheck.ok) {
        sendPacket(socket, errorPacket(404, "User not found."))
        return 
    }

    const relation = await getFriendRelation(fromId, packet.to)
    if (relation.requesterRelationState !== FriendStatut.FRIEND) {
        sendPacket(socket, errorPacket(403, "You are not friends."))
        return 
    }

    if (isOnline(packet.to) === false) {
        sendPacket(socket, errorPacket(409, "User is offline."))
        return
    }

    if (isInBattle(fromId) || isInBattle(packet.to)) {
        sendPacket(socket, errorPacket(409, "A player is already in a battle."))
        return
    }

    if (getOutgoing(fromId)) {
        sendPacket(socket, errorPacket(409, "You already have a pending challenge."))
        return
    }

    const teamCheck = await teamCheckForChallenge(fromId, packet.teamId)
    if (!teamCheck.ok) {
        sendPacket(socket, errorPacket(teamCheck.code, teamCheck.status))
        return
    }

    const challenge = createChallenge(fromId, packet.to, packet.teamId)
}

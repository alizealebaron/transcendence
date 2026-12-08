/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* constant.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 09:52:26 by rruiz           #+#    #+#              */
/* Updated: 2026/12/05 15:57:26 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

export const TURN_PHASE = {
    waitingActions: "waiting_actions",
    forcedSwitch: "forced_switch",
    finished: "finished"
}

export const ACTIONS = {
    move: "move",
    struggle: "struggle",
    switch: "switch"
}

export const EVENTS = {
    move: "move",
    switch: "switch",
    faint: "faint",
    skipped: "skipped",
    recoil: "recoil",
    heal: "heal",
    win: "win",
    draw: "draw"
}

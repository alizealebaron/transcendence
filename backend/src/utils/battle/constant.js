/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* constant.js                                       :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 09:52:26 by rruiz           #+#    #+#              */
/* Updated: 2026/12/12 16:07:21 by rruiz           ###   ########.fr       */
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
    draw: "draw",
    status: "status",
    statusDamage: "status_damage",
    item: "item"
}

export const AILMENT = {
    burn: "burn",
    freeze: "freeze",
    poison: "poison",
    paralysis: "paralysis",
    sleep: "sleep"
}

export const TYPES = {
	normal: "normal",
    fire: "fire",
    water: "water",
    grass: "grass",
    electric: "electric",
    ice: "ice",
    fighting: "fighting",
	poison: "poison",
    ground: "ground",
    flying: "flying",
    psychic: "psychic",
    bug: "bug",
    rock: "rock",
    ghost: "ghost",
	dragon: "dragon",
    dark: "dark",
    steel: "steel",
    fairy: "fairy"
}
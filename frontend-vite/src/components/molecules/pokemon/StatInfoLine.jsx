/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* StatInfoLine.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/27 12:11:19 by alebaron        #+#    #+#              */
/* Updated: 2026/11/27 15:34:33 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import Text from '../../atoms/text/Text';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

const enumStat = {
	"HP"             : "HP",
	"attack"         : "Attack",
	"defense"        : "Defense",
	"attack-special" : "Sp. Atk",
	"defense-special": "Sp. Def",
	"speed"          : "Speed",
};

const ENUM_STAT_BG = {
	"HP"             : "bg-red-600",
	"attack"         : "bg-orange-600",
	"defense"        : "bg-yellow-600",
	"attack-special" : "bg-blue-600",
	"defense-special": "bg-green-600",
	"speed"          : "bg-pink-600",
};

/* +---------------------------------------------------------------------+ */
/* |                           Calculs stats                             | */
/* +---------------------------------------------------------------------+ */

const calculHP = (baseStat, evStat) => {
	
	// Shedninja :D
	if (baseStat === 1) { return 1; }
	
	// Les autres pokémons normaux
    return Math.floor(baseStat + 75 + evStat);
}

const calculStat = (baseStat, evStat, nature_multiplier) => {
	return Math.floor((baseStat + 20 + evStat) * nature_multiplier);
}

const calcul_multiplier = (stat_name, nature) => {

    if (nature.nat_up   == stat_name) { return 1.1; }
    if (nature.nat_down == stat_name) { return 0.9; }

    return 1;
}

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const StatInfoLine = ({ stat_name, baseStat, evStat, nature }) => {

	// On calcul le multiplicateur du à la nature
	const stat_multiplier = calcul_multiplier(stat_name, nature);

	// On calcul la stat finale du poké
	const stat = stat_name == "HP" ? calculHP(baseStat, evStat) : calculStat(baseStat, evStat, stat_multiplier);

	// On borne entre 0 et 100 % Parceque au mieux on a plus de 255 HP (coucou leuphorie) mais la barre sera remplie
	// Au pire on a genre, un HP (salut shedninja le nullos) mais normalement on peut pas avoir moins de 1 dans une stat
	const stat_percent = Math.min(100, (stat / 255) * 100).toFixed(1);

	// On initialise le bg ici parceque sinon tailwind load pas et ça fonctionne pas
	const bg = ENUM_STAT_BG[stat_name] ?? 'bg-blue3';

	return (
		// Colonnes : nom | base | barre | valeur | EV
		<div className="grid grid-cols-[4.5rem_2.5rem_1fr_2.5rem_4rem] items-center gap-2">

			<Text text={enumStat[stat_name]} class_css="text-right" />

			<Text text={baseStat} class_css="text-right" />

			<div className="h-3 bg-blue1 rounded-full overflow-hidden">
				<div
					className={`h-full rounded-full ${bg} transition-all`}
					style={{ width: `${stat_percent}%` }}
				/>
			</div>

			<Text text={stat} class_css="text-right font-bold" />

			{/* Colonne EV : toujours présente, vide si pas d'EV */}
			<div className="text-left">
				{evStat > 0 && (
					<Text text={`+ (${evStat})`} class_css="text-xs text-yell1" />
				)}
			</div>
		</div>
	);
};

export default StatInfoLine;
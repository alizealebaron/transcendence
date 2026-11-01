/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/21 13:50:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState } from 'react';
import SearchBar from '../molecules/SearchBar';
import AttackButton from '../atoms/AttackButton';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

class attack {
    constructor(name, type, pp, power, categorie) {
        this.name = name;
        this.type = type;
        this.pp = pp;
        this.power = power;
        this.categorie = categorie;
    }
}

var buzz_bug = new attack('buzz bug', 'bug', '10', '40', 'physic')
var sucker_punch = new attack('sucker punch', 'dark', '25', '60', 'physic')
var outrage = new attack('outrage', 'dragon', '8', '60', 'physic')
var thunder = new attack('thunder', 'electric', '15', '60', 'special')
var moon_blast = new attack('moon blast', 'fairy', '10', '60', 'special')
var close_combat = new attack('close combat', 'fighting', '5', '60', 'physic')
var fire_punch = new attack('fire punch', 'fire', '15', '60', 'physic')
var fly = new attack('fly', 'flying', '10', '60', 'physic')
var shadow_ball = new attack('shadow ball', 'ghost', '10', '60', 'special')
var leech_seed = new attack('leech seed', 'grass', '5', '60', 'special')
var seisme = new attack('seisme', 'ground', '8', '60', 'special')
var blizzard = new attack('blizzard', 'ice', '5', '60', 'special')
var charge = new attack('charge', 'normal', '20', '60', 'physic')
var poison_spike = new attack('poison spike', 'poison', '15', '60', 'physic')
var calm_mind = new attack('calm mind', 'psychic', '10', '60', 'status')
var stone_edge = new attack('stone edge', 'rock', '10', '60', 'physic')
var iron_tail = new attack('iron tail', 'steel', '20', '60', 'physic')
var surf = new attack('surf', 'water', '10', '60', 'special')

const moves = [
	buzz_bug, sucker_punch, outrage, thunder, moon_blast,
	close_combat, fire_punch, fly, shadow_ball, leech_seed,
	seisme, blizzard, charge, poison_spike, calm_mind, stone_edge,
 	iron_tail, surf
]

const DebugComponent = () => {
	return (
		<div className="flex flex-col gap-2 w-full items-center justify-center p-5 bg-blue2">
			<div className='flex flex-row gap-2'>
				<AttackButton attack={outrage}/>
				<AttackButton attack={surf}/>
				<AttackButton attack={fly}/>
				<AttackButton attack={blizzard}/>
			</div>
			<div className='flex flex-row gap-2'>
				<AttackButton attack={shadow_ball}/>
				<AttackButton attack={poison_spike}/>
				<AttackButton attack={calm_mind}/>
				<AttackButton attack={moon_blast}/>
			</div>
			<div className='flex flex-row gap-2'>
				<AttackButton attack={fire_punch}/>
				<AttackButton attack={close_combat}/>
				<AttackButton attack={seisme}/>
				<AttackButton attack={stone_edge}/>
			</div>
			<div className='flex flex-row gap-2'>
				<AttackButton attack={leech_seed}/>
				<AttackButton attack={buzz_bug}/>
				<AttackButton attack={thunder}/>
			</div>
			<div className='flex flex-row gap-2'>
				<AttackButton attack={iron_tail}/>
				<AttackButton attack={charge}/>
				<AttackButton attack={sucker_punch}/>
			</div>

			{/* {
                moves.map((move, index) => {
                    return <AttackButton attack={move}/>
                })
            }		 */}
		</div>
	);
};

// === Composants de debug par défaut, à pas supprimé, me sert à me souvenir de certaines choses === //
// Si vous plaît merci de passer votre chemin Ô noble voyageur, il n'y a rien à voir, simplement du debug 
// une certaine folie naissante, mais je crois que c'est parceque je commence un peu à vriller avec ce projet.

// const DebugComponent = () => {

// 	const { data, error, loading, refetch } = useHealth();

// 	if (loading) return <p>Chargement…</p>;
// 	if (error) return <p>Erreur {error.status} : {error.message}</p>;

// 	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
// };

export default DebugComponent;
/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   BattleFrame.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 11:43:15 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/29 11:55:02 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerScore from '../molecules/PlayerScore';
import Subtitle from '../atoms/Subtitle';
import Podium from './Podium';
import { useTranslation } from 'react-i18next';
import { useGetUsers } from "../../hooks/useUser";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import bg from "../../assets/background/n.png";
import MoonBall from '../../assets/icones/Moon_Ball.png';
import LinkButton from '../atoms/LinkButton';
import FightFrame from './FightFrame';
import Chat from '../molecules/Chat';
import AttackButton from '../atoms/AttackButton';

class attack {
    constructor(name, type, pp, power, categorie) {
        this.name = name;
        this.type = type;
        this.pp = pp;
        this.power = power;
        this.categorie = categorie;
    }
}

var charge = new attack('charge', 'normal', '20', '40', 'physic')
var surf = new attack('surf', 'water', '10', '60', 'special')

const BattleFrame = () => {
    
    const isfinished = false
    
    let buttonDiv
    
    if (isfinished) {
        buttonDiv = (
            // leave and rematch buttons
            <div>
                <LinkButton />
                <LinkButton />
            </div>
        )
    } else {
        buttonDiv = (
            <div>
                {/* attack buttons */}
                <div className='flex gap-3'>
                    <AttackButton attack={charge}/>
                    <AttackButton attack={surf}/>
                    <AttackButton />
                    <AttackButton />
                </div>
                {/* ff button */}
                <LinkButton /> 
            </div>
        )
    }
    
    return (
    <div className='flex flex-col items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat'>
        {/* fight render */}
        <FightFrame />
            {buttonDiv}
        {/* in game chat */}
        <Chat />
    </div>
    );
};
 
export default BattleFrame;
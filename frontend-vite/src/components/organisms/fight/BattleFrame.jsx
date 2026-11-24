/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   BattleFrame.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 11:43:15 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:06:08 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerScore from '../../molecules/leaderboard/PlayerScore';
import Subtitle from '../../atoms/text/Subtitle';
import Podium from '../leaderboard/Podium';
import { useTranslation } from 'react-i18next';
import { useGetUsers } from "../../../hooks/api/useUser";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import bg from "../../../assets/background/n.png";
import MoonBall from '../../../assets/icones/Moon_Ball.png';
import LinkButton from '../../atoms/button/LinkButton';
import FightFrame from './FightFrame';
import Chat from '../../molecules/chat/Chat';
import AttackButton from '../../atoms/button/AttackButton';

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
var thunder = new attack('thunder', 'electric', '15', '70', 'special')
var fire_punch = new attack('fire punch', 'fire', '10', '60', 'physic')

const BattleFrame = () => {
    
    const isfinished = false
    
    let buttonDiv
    
    if (isfinished) {
        buttonDiv = (
            // leave and rematch buttons
            <div className='flex gap-3'>
                <LinkButton class_css='btn-whit w-30' label='Back to menu' onclick={() => window.location.href='/'}/>
                <LinkButton class_css='btn-whit w-30' label='Rematch'/>
            </div>
        )
    } else {
        buttonDiv = (
            <div>
                {/* attack buttons */}
                <div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
                    <AttackButton attack={charge}/>
                    <AttackButton attack={surf}/>
                    <AttackButton attack={thunder}/>
                    <AttackButton attack={fire_punch}/>
                </div>
                {/* ff button */}
                <LinkButton />
            </div>
        )
    }
    
    return (
    <div className='flex flex-col items-center justify-top min-h-[89vh] bg-cover bg-center bg-no-repeat pt-5 gap-3'>
        {/* fight render */}
        <FightFrame />
        {buttonDiv}
        
        {/* in game chat */}
        <Chat />
    </div>
    );
};
 
export default BattleFrame;
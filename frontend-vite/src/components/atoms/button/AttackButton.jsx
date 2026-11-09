/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   AttackButton.jsx                                   :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 12:38:55 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:04:05 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';
import Text from '../text/Text';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const TYPE_BG = {
  bug: 'bg-bug',
  dark: 'bg-dark',
  dragon: 'bg-dragon',
  electric: 'bg-electric',
  fairy: 'bg-fairy',
  fighting: 'bg-fighting',
  fire: 'bg-fire',
  flying: 'bg-flying',
  ghost: 'bg-ghost',
  grass: 'bg-grass',
  ground: 'bg-ground',
  ice: 'bg-ice',
  normal: 'bg-normal',
  poison: 'bg-poison',
  psychic: 'bg-psychic',
  rock: 'bg-rock',
  steel: 'bg-steel',
  water: 'bg-water',
}

const AttackButton = ({label, onclick, class_css, type = 'button', ariaLabel, attack}) => {
    return (
        <div className={`flex w-[175px] md:w-[200px] h-[70px] md:h-[80px] rounded bg-linear-to-br ${attack?.type}-grad shadow-2xl items-center justify-center p-1`}>
            <div type={type} className={`relative w-full h-full ${TYPE_BG[attack?.type]} rounded text-blue1 hover:opacity-70 cursor-pointer`}>
                {/* attack name */}
                <div className='absolute inset-1 md:inset-2 flex items-top justify-center'>
                    <Text text={attack?.name} class_css='text-center text-[15px] md:text-[18px]'/>
                </div>

                {/* attack type */}
                <div className='absolute bottom-1 left-2 text-[13px] md:text-[15px]'>
                    <Text text={attack?.type} class_css=''/>
                </div>

                {/* attack pp */}
                <div className='absolute bottom-1 right-2 text-[13px] md:text-[15px]'>
                    <Text text={attack?.pp + '/' + attack?.pp} class_css=''/>
                </div>
            </div>
        </div>
    );
};

export default AttackButton;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonSelect.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 11:21:02 by alebaron        #+#    #+#              */
/* Updated: 2026/11/18 13:33:17 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import PokemonImage from '../../atoms/image/PokemonImage';
import { FaCirclePlus } from "react-icons/fa6";
import Text from '../../atoms/text/Text';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const UndefinedInfo = () => {

    return (
        <div className='flex justify-center items-center border border-blue3 bg-blue4 rounded p-3 min-h-28'>
            <FaCirclePlus />
        </div>
    );
}

const PokemonInfo = (pkm) => {
    
    pkm = pkm.pkm;
    return (
        <div className='flex justify-center border border-blue3 bg-blue4 rounded p-3'>
            <PokemonImage num_pkm={pkm.pkm.pkm_id} side="front"/>
            <div>
            </div>
        </div>
    );
}

const PokemonSelect = ({class_css, pkm}) => {
    return pkm ? <PokemonInfo pkm={pkm}/> : <UndefinedInfo />;
};
 
export default PokemonSelect;
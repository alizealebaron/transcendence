/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* MoveLine.jsx                                      :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 12:28:26 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 14:41:35 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import { capitalizeFirst } from '../../../utils/utils';
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const UndefinedMove = ({index}) => {

    const { t } = useTranslation();

    return (
        <div className='abi_line my-1'>
            Move {(index + 1)}
        </div>
    );
};

const InfoMove = ({index}) => {

    const { t } = useTranslation();

    return (
        <div className='abi_line my-1'>
            Move ouai ouai ouai
        </div>
    );
    
};

const MoveLine = ({index, move_id, pkm_id}) => {
	return (move_id ? <InfoMove move_id={move_id} index={index} pkm_id={pkm_id}/> : <UndefinedMove index={index}/>);
};
 
export default MoveLine;
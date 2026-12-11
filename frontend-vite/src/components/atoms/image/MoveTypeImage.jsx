/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* MoveTypeImage.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/24 16:30:56 by alebaron        #+#    #+#              */
/* Updated: 2026/11/24 16:34:10 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';
import Image from './Image';
import { capitalizeFirst } from '../../../utils/utils';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const url = "https://play.pokemonshowdown.com/sprites/categories/";

const MoveTypeImage = ({class_css, category}) => {
    return <Image class_css={class_css} img = {url + capitalizeFirst(category) + ".png"} alt={"Attack categorie " + category}/>
};
 
export default MoveTypeImage;

/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonImage.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/09 16:41:57 by alebaron        #+#    #+#              */
/* Updated: 2026/11/19 13:44:25 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';
import Image from './Image';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const front_url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
const back_url = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/';

const PokemonImage = ({class_css, num_pkm, side = "front"}) => {
    const url = side == "front" ? front_url : back_url;
    return <Image class_css={class_css} img = {url + num_pkm + ".png"} alt={"Image Pokemon " + num_pkm}/>
};
 
export default PokemonImage;
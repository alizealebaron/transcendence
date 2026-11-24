/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ObjectImage.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/18 16:05:40 by alebaron        #+#    #+#              */
/* Updated: 2026/11/18 16:06:59 by alebaron        ###   ########.fr       */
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

const url = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/";

const ObjectImage = ({class_css, obj_name}) => {
    return <Image class_css={class_css} img = {url + obj_name + ".png"} alt={"Object image " + obj_name}/>
};
 
export default ObjectImage;


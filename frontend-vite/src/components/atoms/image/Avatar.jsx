/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   Avatar.jsx                                         :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: ancourti <ancourti@student.42lehavre.fr    +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/20 14:31:04 by tcolson           #+#    #+#             */
/*   Updated: 2026/12/17 05:58:36 by ancourti         ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../atoms.css';
import Image from './Image';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

// const url = 'https://ft_showdown.42.localhost/api/user/avatar/';
const url = import.meta.env.VITE_API_URL + '/user/avatar/';


// alt est a changer, ajout d'un parametre ?
const Avatar = ({class_css, user_avatar}) => {
    return <Image class_css={class_css} img = {url + user_avatar} alt="Avatar"/>
};
 
export default Avatar;
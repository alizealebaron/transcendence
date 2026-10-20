/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   Avatar.jsx                                         :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/20 14:31:04 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/20 14:59:54 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import './atoms.css';
import Image from './Image';

/* +---------------------------------------------------------------------+ */
/* |                               Atoms                                 | */
/* +---------------------------------------------------------------------+ */

const url = 'https://ft_showdown.42.localhost/api/user/avatar/';

// alt est a changer, ajout d'un parametre ?
const Avatar = ({class_css, user_avatar}) => {
    console.log(url + user_avatar)
    return <Image class_css={class_css} img = {url + user_avatar}/>
};
 
export default Avatar;
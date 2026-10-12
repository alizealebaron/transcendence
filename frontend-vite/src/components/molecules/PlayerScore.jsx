/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerScore.jsx                                    :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:15:59 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/12 15:21:01 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';
import Text from '../atoms/Text';
import Image from '../atoms/Image';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PlayerScore = ({user}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <Image img={user.user_avatar}/>
            <Text text={user.user_name} class_css="big-btn btn-blue"/>
            <Text text={user.user_elo}/>
        </div>
    );
};
 
export default PlayerScore;
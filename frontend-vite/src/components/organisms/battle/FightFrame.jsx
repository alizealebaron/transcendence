/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   FightFrame.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/28 12:28:11 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/30 15:28:00 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import Image from '../../atoms/image/Image';
import bg from "../../../assets/battle/background/battle-cave.png";
import platform from "../../../assets/battle/platform/cave.png";
import platform_opp from "../../../assets/battle/platform/cave_opp.png";

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const FightFrame = ({class_css,}) => {
    return (
        <div className="flex items-center justify-center w-[55vh] md:w-[85vh] h-[26vh] md:h-[40vh] bg-size-[55vh] md:bg-size-[85vh] bg-center bg-no-repeat border-2 border-yell2 rounded"
                style={{ backgroundImage: `url(${bg})` }}>
        <Image img={platform} class_css='relative right-18 md:right-35 top-18 md:top-37 scale-75 md:scale-150'/>
        <Image img={platform_opp} class_css='absolute right-10 md:right-60 md:top-65 scale-110 md:scale-200'/>
        </div>
    );
};

export default FightFrame;
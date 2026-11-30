/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   PlayerCard.jsx                                     :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/20 14:19:14 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/27 13:57:00 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import '../molecules.css';
import Text from '../../atoms/text/Text';
import Avatar from '../../atoms/image/Avatar';
import Image from '../../atoms/image/Image';
import Gold from '../../../assets/icones/gold.png';
import Silver from '../../../assets/icones/silver.png';
import Bronze from '../../../assets/icones/bronze.png';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const PlayerCard = ({user, place}) => {
    let cont, grad, light_grad, plate, trophy
    if (place === '1') {
        cont = "cont-gold"
        grad = "gold-grad"
        light_grad = "light-gold-grad"
        plate = "border-2 rounded border-yell3 bg-blue2"
        trophy = Gold;
    } else if (place === '2') {
        cont = "cont-silver"
        grad = "silver-grad"
        light_grad = "light-silver-grad"
        plate = "border-2 rounded border-slate-400 bg-blue2"
        trophy = Silver;
    } else if (place === '3') {
        cont = "cont-bronze"
        grad = "bronze-grad"
        light_grad = "light-bronze-grad"
        plate = "border-2 rounded border-orange-300 bg-blue2"
        trophy = Bronze;
    } else {
        cont = "cont-blue"
        grad = "blue-grad"
        light_grad = "light-blue-grad"
        plate = "bg-[#FADA5B]"
        trophy = None;
    }

    return (
        <div className='grid h-full w-25 md:w-46 grid-cols-1 justify-items-center'>
            {/* trophy + avatar header */}
            <div className="grid shrink-0 w-full grid-cols-1 grid-rows-1 items-center translate-y-16 md:translate-y-21">
                {/* trophy */}
                <div className="col-start-1 min-h-[200px] min-w-[200px] md:min-h-[300px] md:min-w-[300px] row-start-1 place-self-center z-0 -translate-y-10 md:-translate-y-12">
                    <Image img={trophy}/>
                </div>

                {/* avatar */}
                <div className="col-start-1 row-start-1 min-w-[100px] min-h-[100px] md:min-w-[160px] md:min-h-[160px] w-2/5 h-1/10 place-self-center cursor-pointer z-10" onClick={() => window.location.href=`/profile/${user?.user_name}`} >
                    <div className={`rounded-full bg-linear-to-br ${grad} p-[5px] md:p-[6px] shadow-2xl`}>
                        <Avatar class_css="rounded-full" user_avatar={user?.user_avatar}/>
                    </div>
                </div>

                {/* place */}
                <div className="col-start-1 row-start-1 md:translate-y-5/10 translate-y-5/10 z-20 place-self-center">
                    <Text text={place} class_css={`text-[45px] md:text-[70px] bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
                </div>
            </div>

            {/* data card */}
            <div className={`flex flex-col min-w-[100px] md:min-w-[180px] w-2/5 h-full justify-between items-center ${cont} bg-blue1`}>
                <div className='flex flex-col justify-center items-center h-[90px] md:h-[100px] shrink-0 justify-end z-20'>
                    <div onClick={() => window.location.href=`/profile/${user?.user_name}`}>
                        <Text text={user?.user_name} class_css={`truncate max-w-full text-[25px] md:text-[30px] bg-linear-to-br ${grad} bg-clip-text text-transparent underline cursor-pointer`}/>
                    </div>
                    <Text text={user?.user_elo} class_css={`text-[30px] md:text-[40px] bg-linear-to-br ${grad} bg-clip-text text-transparent`}/>
                </div>
                <div className='flex flex-col gap-3 items-center h-[90px] md:h-[140px] shrink-0 justify-end'>
                    <div className={`${plate} bg-blue2 rounded pl-2 pr-2 md:pl-5 md:pr-5 shadow-xl`}>
                        <Text text={"Wins: " + user?.user_win} class_css={`text-[14px] md:text-[23px] bg-linear-to-br ${grad} bg-clip-text text-transparent text-center`}/>
                    </div>
                    <div className={`${plate} rounded pl-2 pr-2 md:pl-5 md:pr-5 shadow-xl`}>
                        <Text text={"Loses: " + user?.user_loose} class_css={`text-[14px] md:text-[23px] bg-linear-to-br ${grad} bg-clip-text text-transparent text-center`}/>
                    </div>
                </div>
            </div>
        </div>
    );
};
 
export default PlayerCard;
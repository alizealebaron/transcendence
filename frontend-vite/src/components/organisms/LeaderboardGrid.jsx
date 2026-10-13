/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   LeaderboardGrid.jsx                                :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:29:27 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/13 14:20:51 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerScore from '../molecules/PlayerScore';
import Subtitle from '../atoms/Subtitle';
import { useTranslation } from 'react-i18next';
/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import imgUrl from "../../assets/background/gardevoir.jpg";
import MoonBall from '../../assets/icones/Moon_Ball.png';


const wallpapers = [
    imgUrl
];

function user(avatar, name, elo) {
    this.user_avatar = avatar;
    this.user_name = name;
    this.user_elo = elo;
}
const shadox = new user(MoonBall, "Shadox", 2999);
const gerard = new user(MoonBall, "Gerard5017", 1300);
const ancourti = new user(MoonBall, "Ancourti", 500);


const users = [
    shadox, gerard, ancourti
];

const LeaderboardGrid = () => {
    const { t } = useTranslation();
    return (
    <div className="flex items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat"
         style={{ backgroundImage: `url(${wallpapers[Math.floor(Math.random() * wallpapers.length)]})` }}>
        <div className="flex flex-col gap-6 justify-center items-center w-full max-w-md">
            <Subtitle class_css="font-stormgust text-4xl text-blue1 hidden sm:block" text={t('navigation.leaderboard')}/>
            <ol list-decimal list-inside className="flex flex-col items-center max-w-md cont-blue gap-3 divide-y divide-yell1">
            {
                users.map((user, index) => {
                    return <li key={user.user_name} className="big-btn btn-blue flex gap-3 w-full borderBottom-2" onClick={() => window.location.href='/teambuilder'}>
                            <span className="text-2xl py-2">{index + 1}.</span>
                            <PlayerScore user={user}/>
                        </li>
                })
            }
            </ol>
        </div>
    </div>
    );
};
 
export default LeaderboardGrid;
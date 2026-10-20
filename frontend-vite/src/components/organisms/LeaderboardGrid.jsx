/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   LeaderboardGrid.jsx                                :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: tcolson <tcolson@student.42.fr>            +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/12 14:29:27 by tcolson           #+#    #+#             */
/*   Updated: 2026/10/20 12:27:12 by tcolson          ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import PlayerScore from '../molecules/PlayerScore';
import Subtitle from '../atoms/Subtitle';
import { useTranslation } from 'react-i18next';
import { useGetUser } from "../../hooks/useUser";
import { useGetUsers } from "../../hooks/useUser";
/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

import imgUrl from "../../assets/background/n.png";
import MoonBall from '../../assets/icones/Moon_Ball.png';


const wallpapers = [
    imgUrl
];

// function user(avatar, name, elo) {
//     this.user_avatar = avatar;
//     this.user_name = name;
//     this.user_elo = elo;
// }
// const shadox = new user(MoonBall, "Shadox", 2999);
// const gerard = new user(MoonBall, "Gerard5017", 1300);
// const flareon = new user(MoonBall, "Flaeron", 1120);
// const sahovo = new user(MoonBall, "Sahovo", 233);
// const ancourti = new user(MoonBall, "Ancourti", 180);
// const tcolson = new user(MoonBall, "Tcolson", 122);


// const users = [
//     shadox, gerard, flareon, sahovo, ancourti, tcolson
// ];

const LeaderboardGrid = () => {

    const { data, error, loading, refetch } = useGetUsers();
    // const { data, error, loading, refetch } = useGetUser(2);
    const { t } = useTranslation();
    
    console.log(data)
    
    if (loading) return <p>Chargement en cours...</p>;
    if (error) return <p>Erreur {error.status} : {error.message}</p>;
    
    // const users = [data.profile]

    return (
    <div className="flex items-center justify-center min-h-[89vh] bg-cover bg-center bg-no-repeat"
         style={{ backgroundImage: `url(${wallpapers[Math.floor(Math.random() * wallpapers.length)]})` }}>
        <div className="flex flex-col gap-6 justify-center items-center w-full max-w-md px-5 py-5">
            <Subtitle class_css="font-stormgust text-6xl md:text-7xl text-blue1 block" text={t('navigation.leaderboard')}/>
            <ol list-decimal list-inside className="flex flex-col items-center max-w-md cont-blue gap-3 divide-y divide-yell1">
            {
                data?.users.map((user, index) => {
                    return <li key={user.user_name} className="big-btn btn-blue flex gap-3 w-full borderBottom-2" onClick={() => window.location.href='/profile'}>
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
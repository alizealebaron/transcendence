/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* AddFriendLine.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/27 16:28:15 by alebaron        #+#    #+#              */
/* Updated: 2026/10/28 13:13:29 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import './molecules.css';
import React from 'react';

import Text from '../atoms/Text';
import BorderedAvatar from './BorderedAvatar';

import { FaUserFriends } from "react-icons/fa";
import { useTranslation } from 'react-i18next';
import { useSession } from '../../hooks/useSession';
import { useSendFriendRequest } from '../../hooks/useFriend';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const AddFriendLine = ({ user }) => {

    const { t } = useTranslation();
    
    const sendFriend = useSendFriendRequest();

    const handleClick = (currentUser) => {
        sendFriend.mutate(currentUser.user_id);
    };
    
    return (
        <div className="flex items-center justify-between mx-2 my-2 gap-5">
            <div className="flex items-center gap-5">
                <BorderedAvatar class_css="border-avatar border-avatar-blue w-12" user={user}/>
                <Text class_css="w-25 md:w-60 font-bold" text={user.user_name}/>
            </div>
            {/* On passe une fonction fléchée au onClick () => Car sinon la fonction s'exécute directement. */}
            <button 
                onClick={() => handleClick(user)} 
                className='btn btn-yell flex items-center gap-2 text-xs md:text-sm'
            >
                <FaUserFriends />
                {t('profil.addfriend')}
            </button>
        </div>
    );
};

export default AddFriendLine;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserLine.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/27 16:28:15 by alebaron        #+#    #+#              */
/* Updated: 2026/10/29 17:13:30 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../molecules.css';
import React from 'react';

import Text from '../../atoms/text/Text';
import BorderedAvatar from '../image/BorderedAvatar';

import { FaEye } from "react-icons/fa";
import { GiSwordsEmblem } from "react-icons/gi";
import { useTranslation } from 'react-i18next';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const UserLine = ({ user }) => {

	const { t } = useTranslation();

	return (
		<div className="flex items-center justify-between mx-2 my-2 gap-2">
			<div className="flex items-center gap-5">
				<BorderedAvatar class_css="border-avatar border-avatar-blue w-12" user={user}/>
				<Text class_css="w-25 md:w-60 font-bold" text={user.user_name}/>
			</div>

			<div className='flex items-center gap-2'>
				{/* <button
					onClick={() => window.location.href=`/profile/${user.user_name}`} 
					className='btn btn-red flex items-center gap-2 text-xs md:text-sm'
				>
					<><GiSwordsEmblem />{t('profil.challenge')}</>
				</button> */}

				<button 
					onClick={() => window.location.href=`/profile/${user.user_name}`} 
					className='btn btn-blue flex items-center gap-2 text-xs md:text-sm'
				>
					<FaEye />
					{t('profil.see_profil')}
				</button>
			</div>
			

		</div>
	);
};

export default UserLine;
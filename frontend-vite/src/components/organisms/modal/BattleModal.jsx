/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* BattleModal.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/05 08:52:52 by alebaron        #+#    #+#              */
/* Updated: 2026/12/09 17:10:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import '../organisms.css';

import React, { useEffect, useState } from 'react';
import { errorMessage } from '../../../services/battleProtocol';

import Modal from '../../molecules/modal/Modal';
import SelectTeam from '../../molecules/home/SelectTeam';
import Text from '../../atoms/text/Text';
import AcceptChallengeLine from '../battle/AcceptChallengeLine';

import { useTranslation } from 'react-i18next';
import { useGetUsers } from '../../../hooks/api/useUser';
import { useGetMyTeam } from '../../../hooks/api/useTeam';
import { useBattle } from '../../../hooks/battle/BattleProvider';

// Icones
import { IoMdAddCircleOutline } from "react-icons/io";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Nombre maximums de résultats affichés
const MAX_SEARCH_RESULTS = 6;

/*
** mode     : false ou true
** onClose  : ferme la modal
*/
const BattleModal = ({ mode, onClose }) => {

	// Récupération de la table de traduction
    const { t } = useTranslation();

	const {
		incomingChallenges,
		declineChallenge,
		acceptChallenge,
		error,
	} = useBattle();

	// console.log(incomingChallenges);

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

    return (
        <Modal isOpen onClose={onClose} title={t('battle.modal.title')} taille="max-w-5xl min-h-[70vh]">

            <h2 className="my-4 text-center text-xl">{t('battle.modal.challenge_received')}</h2>

			{ incomingChallenges.length < 1 &&
				(<Text class_css="text-center text-whit1/80 text-xs" text={t('battle.modal.no_challenge_received')}/>)
			}

			{error && <p className="text-error text-center text-xs">{errorMessage(error)}</p>}

			{incomingChallenges.map((challenge) => (
				<AcceptChallengeLine 
					key={challenge.challengeId}
					challenge={challenge}
					onAccept={acceptChallenge}
					onDecline={declineChallenge}
				/>
			))}


        </Modal>
    );
};

export default BattleModal;
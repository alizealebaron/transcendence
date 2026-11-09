/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ChatModal.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 11:39:54 by alebaron        #+#    #+#              */
/* Updated: 2026/11/06 12:59:44 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useTranslation } from 'react-i18next';
import { IoMdClose } from 'react-icons/io';
import Chat from '../chat/Chat';

/* +---------------------------------------------------------------------+ */
/* |                              Organism                               | */
/* +---------------------------------------------------------------------+ */

/*
** user     : L'utilisateur actuellement connecté
** mode     : true | false (false = fermée)
** onClose  : ferme la modal
*/

const ChatModal = ({ user, mode, onClose }) => {

	// Récupération de la table de traduction
	const { t } = useTranslation();

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

	return (
		<div className="fixed top-0 left-0 z-50 flex h-dvh w-full flex-col overflow-hidden bg-[#121212] p-1
			md:top-auto md:bottom-2 md:left-2 md:h-[80vh] md:w-[min(95vw,420px)] md:rounded-lg md:border md:border-yell4 md:shadow-2xl">

			<button
				type="button"
				aria-label="Fermer le chat"
				onClick={onClose}
				className="self-end p-2 text-2xl text-yell3 md:hidden z-51">
				<IoMdClose />
			</button>

			<div className="min-h-0 flex-1">
				<Chat user={user} />
			</div>
		</div>
	);
};
	
export default ChatModal;
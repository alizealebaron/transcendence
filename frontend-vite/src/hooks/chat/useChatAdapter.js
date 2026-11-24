/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useChatAdapter.js                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:56:09 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 20:21:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useMemo } from 'react';
import { createChatAdapter } from '../../adapters/chatAdapter';

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

// Passerelle entre mon adapter et mes components
export function useChatAdapter(currentUser, onActivity, getActiveConversationId)
{
	return useMemo (
		() => createChatAdapter(currentUser, { onActivity, getActiveConversationId }),
		[currentUser.id, onActivity, getActiveConversationId],
	);
}
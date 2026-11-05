/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chatAdapter.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:47:25 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 12:25:12 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { createChatSocket } from '../services/chatSocket';
import { getAvatarUrl } from '../services/avatarService';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Je pose ça là comme ça si ça change (ce qui ne devrait pas arriver) ça sera moins galère à retrouver
const GLOBAL_ID = 'global';

/* +---------------------------------------------------------------------+ */
/* |                              Adapter                                | */
/* +---------------------------------------------------------------------+ */

// conversationId 'global' -> room ; 'dm:42' -> message privé à l'userId 42
function toPacket(conversationId, content) 
{
	if (conversationId?.startsWith('dm:')) 
	{
		return { type: 'MESSAGE', to: Number(conversationId.slice(3)), content };
	}

	return { type: 'MESSAGE', room: 'global', content };
}

function fromServer(data) 
{
	if (data.type !== 'MESSAGE') return null;

	const authorId = String(data.user.user_id);
	const conversationId = data.room_type === 'GLOBAL' ? GLOBAL_ID : `dm:${authorId}`;

	return {
		id: `${conversationId}:${data.msg_id}`,
		conversationId,
		role: 'assistant', // messages des autres : affichés à gauche
		parts: [{ type: 'text', text: data.content }],
		author: {
			id: authorId,
			displayName: data.user.user_name,
			avatarUrl: getAvatarUrl(data.user.user_avatar),
		},
		createdAt: data.created_at,
	};
}

export function createChatAdapter(currentUser, socket = createChatSocket()) 
{
	return {
		// Appelé quand l'utilisateur envoie un message depuis le composer
		async sendMessage({ conversationId, message }) {
			const text = message.parts
				.filter((p) => p.type === 'text')
				.map((p) => p.text)
				.join('');
			socket.send(toPacket(conversationId, text));

			// Pas de réponse correcte dans un chat entre joueurs : on ferme tout de suite
			return new ReadableStream({ start: (c) => c.close() });
		},

		// Appelé au montage de ChatBox, le cleanup au démontage
		subscribe({ onEvent }) {
			return socket.subscribe((data) => {
				const message = fromServer(data);
				if (!message) return;
				if (message.author.id === String(currentUser.id)) return; // écho de nos propres messages
				onEvent({ type: 'message-added', message });
			});
		},
	};
}
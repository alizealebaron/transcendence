/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chatAdapter.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:47:25 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 20:22:34 by alebaron        ###   ########.fr       */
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

// 'global' -> 'global' ; 'dm:1' -> 'to:1'
function toRoom(conversationId) 
{
	return conversationId?.startsWith('dm:') ? `to:${conversationId.slice(3)}` : 'global';
}

function fromServer(data, currentUser, forcedConversationId) 
{
	if (data.type !== 'MESSAGE') return null;

	const authorId = String(data.user.user_id);
	const isMine = authorId === String(currentUser.id);
	const conversationId =
		forcedConversationId ?? (data.room_type === 'GLOBAL' ? GLOBAL_ID : `dm:${authorId}`);

	return {
		id: `${conversationId}:${data.msg_id}`,
		conversationId,
		role: isMine ? 'user' : 'assistant', // les autres s'affichent à gauche
		parts: [{ type: 'text', text: data.content }],
		author: {
			id: authorId,
			displayName: data.user.user_name,
			avatarUrl: getAvatarUrl(data.user.user_avatar),
		},
		createdAt: data.created_at,
	};
}

export function createChatAdapter(currentUser, { socket = createChatSocket(), onActivity } = {})
{
	return {
		async sendMessage({ conversationId, message }) 
		{
			const text = message.parts
				.filter((p) => p.type === 'text')
				.map((p) => p.text)
				.join('');
			socket.send(toPacket(conversationId, text));

			onActivity?.({
				conversationId: conversationId ?? GLOBAL_ID,
				at: new Date().toISOString(),
			});

			return new ReadableStream({ start: (c) => c.close() });
		},

		async listMessages({ conversationId, cursor }) 
		{
			const id = conversationId ?? GLOBAL_ID;
			const room = toRoom(id);

			const packet = { type: 'HISTORY', room, limit: 50 };
			if (cursor) packet.before = Number(cursor);

			const res = await socket.request(
				packet,
				(data) => data.type === 'HISTORY' && data.room === room,
			);

			const messages = res.messages
				.map((m) => fromServer({ type: 'MESSAGE', ...m }, currentUser, id))
				.filter(Boolean);

			return {
				messages,
				cursor: res.nextBefore != null ? String(res.nextBefore) : undefined,
				hasMore: res.hasMore,
			};
		},

		subscribe({ onEvent }) {
			return socket.subscribe((data) => {
				const message = fromServer(data, currentUser);
				if (!message) return;
				if (message.author.id === String(currentUser.id)) return; // écho de nos propres messages
				onEvent({ type: 'message-added', message });
				onActivity?.({
					conversationId: message.conversationId,
					at: message.createdAt,
					author: message.author,
				});
			});
		},
	};
}
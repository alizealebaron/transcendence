/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chatAdapter.js                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:47:25 by alebaron        #+#    #+#              */
/* Updated: 2026/12/05 09:03:35 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { createChatSocket } from '../services/chatSocket';
import { getAvatarUrl } from '../services/avatarService';
import { sanitizeText } from './api';

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Je pose ça là comme ça si ça change (ce qui ne devrait pas arriver) ça sera moins galère à retrouver
const GLOBAL_ID = 'global';

/* +---------------------------------------------------------------------+ */
/* |                              Adapter                                | */
/* +---------------------------------------------------------------------+ */

// conversationId 'global' -> room ; 'dm:42' -> message privé à l'userId 42
function toPacket(conversationId, msg_content) 
{
	if (conversationId?.startsWith('dm:')) 
	{
		return { type: 'MESSAGE', to: Number(conversationId.slice(3)), msg_content };
	}

	return { type: 'MESSAGE', room: 'global', msg_content };
}

// global -> { type: 'HISTORY', room: 'global' } ; 'dm:7' -> { type: 'HISTORY', to: 7 }
function toHistoryPacket(conversationId, cursor)
{
	const packet = conversationId?.startsWith('dm:')
		? { type: 'HISTORY', to: Number(conversationId.slice(3)) }
		: { type: 'HISTORY', room: GLOBAL_ID };

	if (cursor) packet.before = Number(cursor); // ⚠️ nom du champ à confirmer avec le backend
	return packet;
}

// Reconnaît la réponse à une requête HISTORY.
function isHistoryResponse(data, conversationId)
{
	if (data.type !== 'HISTORY') return false;

	const isGlobal = data.room === GLOBAL_ID || data.room_type === 'GLOBAL';
	return conversationId.startsWith('dm:') ? !isGlobal : isGlobal;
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
		role: isMine ? 'user' : 'assistant',
		parts: [{ type: 'text', text: data.msg_content }],
		author: {
			id: authorId,
			displayName: data.user.user_name,
			avatarUrl: getAvatarUrl(data.user.user_avatar),
		},
		createdAt: data.msg_created_at,
	};
}

// Créer une seule fois un chat adapter pour éviter de le faire dans chacun des components qui pourrait l'utiliser
export function createChatAdapter(
	currentUser,
	{ socket = createChatSocket(), onActivity, getActiveConversationId = () => GLOBAL_ID } = {},
)
{
	return {
		async sendMessage({ conversationId, message }) 
		{
			const text = sanitizeText(message.parts
				.filter((p) => p.type === 'text')
				.map((p) => p.text)
				.join(''));

			// On n'envoie ni message vide, ni message trop long
			if (text && text.length <= 1000) {
				socket.send(toPacket(conversationId, text));

				onActivity?.({
					conversationId: conversationId ?? GLOBAL_ID,
					at: new Date().toISOString(),
				});
			}

			return new ReadableStream({ start: (c) => c.close() });
		},

		async listMessages({ conversationId, cursor }) 
		{
			const id = conversationId ?? GLOBAL_ID;

			const res = await socket.request(
				toHistoryPacket(id, cursor),
				(data) => isHistoryResponse(data, id),
			);

			const messages = (res.messages ?? [])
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
				// Met à jour la liste (tri), quelle que soit la conversation
				onActivity?.({
					conversationId: message.conversationId,
					at: message.createdAt,
					author: message.author,
				});

				// MUI applique les événements temps réel à la conversation affichée, sans regarder
				// conversationId : on ne lui transmet donc que les messages de la conversation active
				if (message.conversationId !== getActiveConversationId()) return;
				onEvent({ type: 'message-added', message });
			});
		},
	};
}
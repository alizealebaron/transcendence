/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* useChatConversations.js                           :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 20:18:23 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 20:35:41 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useCallback, useMemo, useState } from 'react';
import { useFriends } from '../api/useFriend';
import { getAvatarUrl } from '../../services/avatarService';

/* +---------------------------------------------------------------------+ */
/* |                               Hooks                                 | */
/* +---------------------------------------------------------------------+ */

// Les plus récentes d'abord ; sans date, en bas
const byRecent = (a, b) => (b.lastMessageAt ?? '').localeCompare(a.lastMessageAt ?? '');

// Permet de récupérer mes conversations avec mes amis
export function useChatConversations(currentUserId)
{
	const { data } = useFriends();

	const friends = useMemo(() => {
		if (Array.isArray(data)) return data;
		return data?.friendList ?? [];
	}, [data]);

	const [seen, setSeen] = useState({}); // activité de la session : { [conversationId]: {...} }

	const onActivity = useCallback(({ conversationId, at, author }) => {
		setSeen((prev) => ({
			...prev,
			[conversationId]: {
				...prev[conversationId],
				lastMessageAt: at,
				...(author && { title: author.displayName, avatarUrl: author.avatarUrl }),
			},
		}));
	}, []);

	const conversations = useMemo(() => {
		const map = new Map();
		map.set('global', { id: 'global', title: 'Global' });

		friends.forEach((relation) => {
			const friend = relation.user_1;

			const id = `dm:${friend.user_id}`;
			map.set(id, {
				id,
				title: friend.user_name,
				avatarUrl: getAvatarUrl(friend.user_avatar),
				lastMessageAt: relation.last_message_at,
			});
		});

		// Activité de la session (inclut un DM reçu d'un inconnu : il est créé à la volée)
		Object.entries(seen).forEach(([id, s]) => {
			const base = map.get(id) ?? { id, title: s.title ?? id, avatarUrl: s.avatarUrl };
			map.set(id, { ...base, lastMessageAt: s.lastMessageAt });
		});

		return [...map.values()].sort(byRecent);
	}, [friends, seen, currentUserId]);

	return { conversations, onActivity };
}
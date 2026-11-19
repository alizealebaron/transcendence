/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Chat.jsx                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/06 11:36:13 by alebaron        #+#    #+#              */
/* Updated: 2026/11/06 11:39:01 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useCallback, useRef, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { ChatBox } from '@mui/x-chat';
import { useChatAdapter } from '../../../hooks/chat/useChatAdapter';
import { getAvatarUrl } from '../../../services/avatarService';
import { useChatConversations } from '../../../hooks/chat/useChatConversations';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const darkTheme = createTheme({ palette: { mode: 'dark' } });

function Chat({ user }) 
{
	const currentUser = {
		id: String(user.user_id),
		displayName: user.user_name,
		avatarUrl: getAvatarUrl(user.user_avatar),
	};

	const { conversations, onActivity } = useChatConversations(currentUser.id);
	// Conversation affichée : l'adapter doit la connaître pour n'envoyer à MUI que ses messages
	const [activeId, setActiveId] = useState('global');
	const activeIdRef = useRef('global');
	const getActiveId = useCallback(() => activeIdRef.current, []);
	// id vaut undefined quand l'utilisateur revient à la liste (flèche <-) : on le garde tel quel
	const handleActiveChange = useCallback((id) => {
		activeIdRef.current = id;
		setActiveId(id);
	}, []);

	const adapter = useChatAdapter(currentUser, onActivity, getActiveId);

	return (
		<ThemeProvider theme={darkTheme}>
			<ChatBox
				adapter={adapter}
				currentUser={currentUser}
				conversations={conversations}
				activeConversationId={activeId}
				onActiveConversationChange={handleActiveChange}
				variant="compact"
				density="standard"
				layoutMode="split"
				suggestionsAutoSubmit={false}
				features={{
					attachments: false,
					conversationList: true,
					conversationHeader: true,
					scrollToBottom: true,
					helperText: false,
					autoScroll: true,
				}}
				sx={{ height: '80vh' }}
			/>
		</ThemeProvider>
	);
}

export default Chat;
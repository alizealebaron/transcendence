/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 12:46:55 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { ChatBox } from '@mui/x-chat';
import { useSession } from '../../hooks/useSession';
import { useChatAdapter } from '../../hooks/useChatAdapter';
import { getAvatarUrl } from '../../services/avatarService';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const conversations = [{ id: 'global', title: 'Global' }];
const darkTheme = createTheme({ palette: { mode: 'dark' } });

function ChatBoxConnected({ user }) 
{
	const adapter = useChatAdapter(user);

	return (
		<ThemeProvider theme={darkTheme}>
			<ChatBox
				adapter={adapter}
				currentUser={{
					id: String(user.user_id),
					displayName: user.user_name,
					avatarUrl: getAvatarUrl(user.user_avatar),
				}}
				initialConversations={conversations}
				initialActiveConversationId="global"
				variant="default"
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
				sx={{ height: '100%' }}
			/>
		</ThemeProvider>
	);
	
}

function DebugComponent() 
{
	const { user, isAuthenticated, isLoading, isError } = useSession();

	if (isLoading) return <p>Chargement du chat…</p>;
	if (isError || !isAuthenticated) return <p>Connecte-toi pour accéder au chat.</p>;

	return <ChatBoxConnected user={user} />;
}

export default DebugComponent;


// === Composants de debug par défaut, à pas supprimé, me sert à me souvenir de certaines choses === //
// Si vous plaît merci de passer votre chemin Ô noble voyageur, il n'y a rien à voir, simplement du debug 
// une certaine folie naissante, mais je crois que c'est parceque je commence un peu à vriller avec ce projet.

// const DebugComponent = () => {

// 	const { data, error, loading, refetch } = useHealth();

// 	if (loading) return <p>Chargement…</p>;
// 	if (error) return <p>Erreur {error.status} : {error.message}</p>;

// 	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
// };

//export default DebugComponent;
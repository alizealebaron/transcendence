/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 20:31:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useCallback, useRef, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { ChatBox } from '@mui/x-chat';
import { useSession } from '../../hooks/useSession';
import { useChatAdapter } from '../../hooks/useChatAdapter';
import { getAvatarUrl } from '../../services/avatarService';
import { useChatConversations } from '../../hooks/useChatConversations';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const darkTheme = createTheme({ palette: { mode: 'dark' } });

function ChatBoxConnected({ user }) 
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

function DebugComponent() 
{
	const { user, isAuthenticated, isLoading, isError } = useSession();

	if (isLoading) return <p>Chargement du chat…</p>;
	if (isError || !isAuthenticated) return <p>Connecte-toi pour accéder au chat.</p>;

	return <ChatBoxConnected user={user} />;
}

export default DebugComponent;


// === Composants de debug par défaut, à pas supprimer, me sert à me souvenir de certaines choses === //
// Si vous plaît merci de passer votre chemin Ô noble voyageur, il n'y a rien à voir, simplement du debug 
// une certaine folie naissante, mais je crois que c'est parceque je commence un peu à vriller avec ce projet.

// const DebugComponent = () => {

// 	const { data, error, loading, refetch } = useHealth();

// 	if (loading) return <p>Chargement…</p>;
// 	if (error) return <p>Erreur {error.status} : {error.message}</p>;

// 	return (<div><pre>{JSON.stringify(data, null, 2)}</pre></div>);
// };

//export default DebugComponent;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/21 13:50:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { ChatBox } from '@mui/x-chat';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

export default function DebugComponent() {
	<ChatBox
		//adapter={adapter}
		currentUser={currentUser}
		members={members}
		initialConversations={conversations}
		activeConversationId={activeConversationId}
		onActiveConversationChange={setActiveConversationId}
		variant="default"
		density="standard"
		layoutMode="standard"
		suggestions={sampleSuggestions}
		suggestionsAutoSubmit={false}
		features={{
			conversationList: true,
			conversationHeader: true,
			scrollToBottom: true,
			attachments: true,
			helperText: true,
			autoScroll: true,
			suggestions: true,
		}}
		sx={{ height: '100%' }}
	/>
}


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
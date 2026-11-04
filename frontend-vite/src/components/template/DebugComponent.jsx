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

import React, { useState, useEffect } from 'react';
import { ChatBox } from '@mui/x-chat';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

function DebugComponent() 
{
	const [messages, setMessages] = useState([]);
	const [messageInput, setMessageInput] = useState('');

	useEffect(() => {

		const socket = new WebSocket('wss://ft_showdown.42.localhost/api/chat');

		socket.onopen = () => {
			console.log('WebSocket connection established.');
		};

		socket.onmessage = (event) => {
			const receivedMessage = JSON.parse(event.data);
			setMessages([...messages, receivedMessage]);
		};

		return () => {
			socket.close();
		};

	}, [messages]);

	const sendMessage = () => {
		const socket = new WebSocket('wss://ft_showdown.42.localhost/api/chat');
		if (messageInput.trim() !== '') {
			const message = {
				text: messageInput,
				timestamp: new Date().toISOString(),
			};
			socket.send(JSON.stringify(message));
			setMessageInput('');
		}
	};

	return (
		<div className="App">
		<div className="chat-container">
			<div className="chat-messages">
			{messages.map((message, index) => (
				<div key={index} className="message">
				{JSON.stringify(message)}
				</div>
			))}
			</div>
			<div className="chat-input">
			<input
				type="text"
				placeholder="Type your message..."
				value={messageInput}
				onChange={(e) => setMessageInput(e.target.value)}
			/>
			<button onClick={sendMessage}>Send</button>
			</div>
		</div>
		</div>
	);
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
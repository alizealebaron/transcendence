/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chatSocket.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:40:06 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 10:46:58 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

// Récupération de l'adresse du websocket de manière modulaire, si on change de nom de domaine ça devrait toujours fonctionner.
const WS_URL = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/api/chat`;

/* +---------------------------------------------------------------------+ */
/* |                              Services                               | */
/* +---------------------------------------------------------------------+ */

// Un seul socket en dehors de mes composants pour éviter de devoir se reconnecter à chaque fois
export function createChatSocket(url = WS_URL) 
{
	// Déclarations des variables
	let ws = null;
	let retry = 0;
	let timer = null;
	let closedByUser = false;
	const listeners = new Set();

	// Déclarations des différentes fonctions utiles

	// Connexion au WebSocket (Socket c'est pas les chaussettes en anglais ? Ca veut dire que le web a des chausettes.)
	// (On me dit dans l'oreillette que je n'ai pas que c'est sock les chaussettes, le web n'a donc pas de chaussette.)
	function connect() 
	{
		if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;
		closedByUser = false;

		// Le cookie session_token (httpOnly) comme déjà présent dans la connexion API
		const socket = new WebSocket(url);
		ws = socket;

		socket.onopen = () => { retry = 0; };

		socket.onmessage = (e) => {
			let data;
			try { data = JSON.parse(e.data); } catch { return; }
			listeners.forEach((fn) => fn(data));
		};

		socket.onclose = () => {
			if (ws === socket) ws = null;
			if (closedByUser) return;
			// J'avoue ça j'ai repris sur internet, y'a trop de chiffre pour mon petit cervo
			timer = setTimeout(connect, Math.min(1000 * 2 ** retry++, 15000));
		};
	}

	// Déconnexion du WebSocket
	function disconnect() 
	{
		closedByUser = true;
		clearTimeout(timer);
		ws?.close();
	}

	// Envoie de message
	function send(packet) 
	{
		if (!ws || ws.readyState !== WebSocket.OPEN) throw new Error('Chat non connecté');
		ws.send(JSON.stringify(packet));
	}

	// Se connecte au premier abonné, se ferme quand il n'y en a plus
	function subscribe(fn) 
	{
		listeners.add(fn);
		connect();
		return () => {
		listeners.delete(fn);
		if (listeners.size === 0) disconnect();
		};
	}

	return { send, subscribe };
}
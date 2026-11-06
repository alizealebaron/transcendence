/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* chatSocket.js                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/05 10:40:06 by alebaron        #+#    #+#              */
/* Updated: 2026/11/05 16:08:01 by alebaron        ###   ########.fr       */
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
	let ws = null;
	let retry = 0;
	let timer = null;
	let closedByUser = false;
	const listeners = new Set();
	const openWaiters = new Set();

	function connect() 
	{
		if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;
		closedByUser = false;

		const socket = new WebSocket(url);
		ws = socket;

		socket.onopen = () => {
			retry = 0;
			openWaiters.forEach((resolve) => resolve());
			openWaiters.clear();
		};
		socket.onmessage = (e) => {
			let data;
			try { data = JSON.parse(e.data); } catch { return; }
			listeners.forEach((fn) => fn(data));
		};
		socket.onclose = () => {
			if (ws === socket) ws = null;
			if (closedByUser) return;
			timer = setTimeout(connect, Math.min(1000 * 2 ** retry++, 15000));
		};
	}

	function disconnect() 
	{
		closedByUser = true;
		clearTimeout(timer);
		ws?.close();
	}

	function send(packet) 
	{
		if (!ws || ws.readyState !== WebSocket.OPEN) throw new Error('Chat non connecté');
		ws.send(JSON.stringify(packet));
	}

	function subscribe(fn) 
	{
		listeners.add(fn);
		connect();
		return () => {
			listeners.delete(fn);
			if (listeners.size === 0) disconnect();
		};
	}

	function waitOpen(timeout = 5000) 
	{
		if (ws?.readyState === WebSocket.OPEN) return Promise.resolve();
		return new Promise((resolve, reject) => {
			const done = () => { clearTimeout(t); resolve(); };
			const t = setTimeout(() => {
				openWaiters.delete(done);
				reject(new Error('Chat non connecté'));
			}, timeout);
			openWaiters.add(done);
		});
	}

	function request(packet, isResponse, timeout = 5000) 
	{
		return new Promise((resolve, reject) => {
			let unsubscribe;
			const fail = (err) => { clearTimeout(t); unsubscribe?.(); reject(err); };
			const t = setTimeout(() => fail(new Error('Pas de réponse du serveur')), timeout);

			unsubscribe = subscribe((data) => {
				if (!isResponse(data)) return;
				clearTimeout(t);
				unsubscribe();
				resolve(data);
			});

			waitOpen().then(() => send(packet)).catch(fail);
		});
	}

	return { send, subscribe, request };
}
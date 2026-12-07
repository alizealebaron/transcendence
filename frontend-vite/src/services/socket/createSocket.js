/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* createSocket.js                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/07 10:08:49 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:08:50 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                          Socket générique                           | */
/* +---------------------------------------------------------------------+ */

// Brique de base partagée par toutes les features temps réel (chat, battle, ...).
// Elle ne connaît AUCUN type de paquet : elle sait juste se connecter, se reconnecter,
// envoyer du JSON et distribuer ce qu'elle reçoit à ses abonnés.

// Construit l'adresse d'un websocket à partir de son chemin ("chat", "battle"...).
// On passe par location.host pour que ça marche quel que soit le nom de domaine.
export function getWsUrl(path)
{
	const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
	return `${protocol}://${location.host}/api/${path}`;
}

// label : juste pour avoir des messages d'erreur lisibles ("Chat non connecté", "Combat non connecté")
export function createSocket(url, { label = 'Socket' } = {})
{
	let ws = null;
	let retry = 0;
	let timer = null;
	let closedByUser = false;
	let openedOnce = false; // Permet de distinguer la 1re connexion d'une RE-connexion

	const listeners = new Set();       // Reçoivent les paquets
	const statusListeners = new Set(); // Reçoivent les changements d'état (open / closed)
	const openWaiters = new Set();

	function notifyStatus(status, reconnect = false)
	{
		statusListeners.forEach((fn) => fn(status, { reconnect }));
	}

	function connect()
	{
		if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) return;
		clearTimeout(timer);
		closedByUser = false;

		const socket = new WebSocket(url);
		ws = socket;

		socket.onopen = () => {
			if (ws !== socket) return;
			retry = 0;
			notifyStatus('open', openedOnce);
			openedOnce = true;
			openWaiters.forEach((resolve) => resolve());
			openWaiters.clear();
		};
		socket.onmessage = (e) => {
			// Un ancien socket en train de se fermer ne doit plus rien distribuer
			if (ws !== socket) return;
			let data;
			try { data = JSON.parse(e.data); } catch { return; }
			listeners.forEach((fn) => fn(data));
		};
		socket.onclose = () => {
			if (ws !== socket) return; // Socket déjà remplacé ou fermé volontairement
			ws = null;
			notifyStatus('closed');
			if (closedByUser) return;
			timer = setTimeout(connect, Math.min(1000 * 2 ** retry++, 15000));
		};
	}

	function disconnect()
	{
		closedByUser = true;
		openedOnce = false;
		clearTimeout(timer);
		const old = ws;
		ws = null;
		old?.close();
		if (old) notifyStatus('closed');
	}

	function send(packet)
	{
		if (!ws || ws.readyState !== WebSocket.OPEN) throw new Error(`${label} non connecté`);
		ws.send(JSON.stringify(packet));
	}

	// Écoute les paquets. Le 1er abonné ouvre la connexion, le dernier la ferme.
	function subscribe(fn)
	{
		listeners.add(fn);
		connect();
		return () => {
			listeners.delete(fn);
			if (listeners.size === 0) disconnect();
		};
	}

	// Le socket est-il ouvert à l'instant T ? (utile quand il l'était déjà avant qu'on s'abonne à son état)
	function isOpen()
	{
		return ws?.readyState === WebSocket.OPEN;
	}

	// Écoute l'état de la connexion : fn('open' | 'closed', { reconnect })
	function onStatus(fn)
	{
		statusListeners.add(fn);
		return () => statusListeners.delete(fn);
	}

	function waitOpen(timeout = 5000)
	{
		if (ws?.readyState === WebSocket.OPEN) return Promise.resolve();
		return new Promise((resolve, reject) => {
			const done = () => { clearTimeout(t); resolve(); };
			const t = setTimeout(() => {
				openWaiters.delete(done);
				reject(new Error(`${label} non connecté`));
			}, timeout);
			openWaiters.add(done);
		});
	}

	// Envoie un paquet et attend la réponse reconnue par isResponse (style "await")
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

	return { send, subscribe, onStatus, isOpen, request };
}

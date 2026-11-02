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
import { useRef, useState } from "react";
import { useGetMe, useUploadAvatar } from "../../hooks/useUser";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const MAX_SIZE = 2 * 1024 * 1024; // 2 Mo
const ALLOWED = ["image/png", "image/jpeg", "image/webp"];

export function DebugComponent() 
{
	const inputRef = useRef(null);
	const [error, setError] = useState(null);
	const { data: me } = useGetMe();
	const { mutate, isPending } = useUploadAvatar();

	const handleChange = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;

		// Validation côté client (confort UX, le serveur doit revalider)
		if (!ALLOWED.includes(file.type)) return setError("Format non supporté");
		if (file.size > MAX_SIZE) return setError("Image trop lourde (2 Mo max)");

		setError(null);
		mutate(file, {
			onError: (err) => setError(err.message),
			onSettled: () => { if (inputRef.current) inputRef.current.value = ""; },
		});
	};

	return (
		<div>
			{me?.user_avatar && <img src={me.user_avatar} alt="avatar" width={96} height={96} />}

			<input
				ref={inputRef}
				type="file"
				accept={ALLOWED.join(",")}
				onChange={handleChange}
				disabled={isPending}
			/>

			{isPending && <p>Envoi en cours…</p>}
			{error && <p role="alert">{error}</p>}
		</div>
	);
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

export default DebugComponent;
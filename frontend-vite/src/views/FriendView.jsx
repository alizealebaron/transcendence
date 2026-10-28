/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* FriendView.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/22 16:36:48 by alebaron        #+#    #+#              */
/* Updated: 2026/10/27 16:57:50 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState, useMemo } from 'react';

import Header from '../components/organisms/Header';
import Footer from '../components/organisms/Footer';
import Subtitle from '../components/atoms/Subtitle';
import SearchBar from '../components/molecules/SearchBar';
import AddFriendLine from '../components/molecules/AddFriendLine';
import Text from '../components/atoms/Text';

import { useTranslation } from 'react-i18next';
import { useGetUsers } from '../hooks/useUser';
import { useSession } from '../hooks/useSession';
import useDebounce from '../hooks/useDebounce';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

// Met un str en minuscule et remplace les accents.
// Les accents ne sont normalement pas utilisés en pseudos mais c'est cool de pouvoir chercher avec non ? 
// Si jamais vous trouvez ça pas cool, et bien, tant pis pour vous. Moi je pense que c'est sympa. Après on peut aussi le retirer.
const normalize = (str) => str.toLowerCase();

export default function FriendView() {

	const [input, setInput] = useState("");
	const debouncedInput = useDebounce(input, 500);
	const { data, error, loading, refetch } = useGetUsers();
	const { t } = useTranslation();

	// Filtre puis trie les utilisateurs quand `data` ou la recherche change
	// useMemo permet de récupérer un résultat entre deux rendus de pages. Il est souvent utilisé pour les filtres.
	// https://react.dev/reference/react/useMemo
	const results = useMemo(() => {
		const query = normalize(debouncedInput.trim());
		const users = data?.users;

		if (!query || !Array.isArray(users)) return [];

		return users
			.filter((user) => normalize(user.user_name).startsWith(query))
			.sort((a, b) => a.user_name.localeCompare(b.user_name));

	}, [data, debouncedInput]);

	const hasSearch = debouncedInput.trim() !== "";

	return (
		<>
			<Header />

			<div className="min-h-[79vh] md:min-h-[88vh] p-5">
				<Subtitle text={t('navigation.friend')} class_css="subtitle mt-1 mb-6" />

				<Text text={t('friends.search_text').toUpperCase()} class_css="mb-1" />
				<SearchBar
					placeholder={t('friends.search_placeholder')}
					class_css="search-bar search-bar-yell"
					setInput={setInput}
				/>

				{loading && <p>Chargement...</p>}
				{error && <p>Une erreur est survenue.</p>}

				{!loading && !error && hasSearch && (
					<div className="w-full border-2 border-yell2 rounded bg-blue1 mt-1 p-1">
						{results.length > 0 ? (
							results.map((user) => <AddFriendLine user={user}/>)
						) : (
							<p>{t('friends.no_result')}</p>
						)}
					</div>
				)}
			</div>

			<Footer />
		</>
	);
}
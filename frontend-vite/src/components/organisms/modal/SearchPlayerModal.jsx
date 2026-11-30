/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* SearchPlayerModal.jsx                             :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/30 12:13:04 by alebaron        #+#    #+#              */
/* Updated: 2026/11/30 14:14:28 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useEffect, useState, useMemo } from 'react';
import Modal from '../../molecules/modal/Modal';
import SearchBar from '../../molecules/search/SearchBar';

import '../organisms.css';

import { useTranslation } from 'react-i18next';
import { useGetUsers } from '../../../hooks/api/useUser';
import useDebounce from '../../../hooks/utils/useDebounce';
import { normalize } from '../../../utils/utils';
import AddFriendLine from '../../molecules/friend/AddFriendLine';
import UserLine from '../../molecules/search/UserLine';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

// Nombre maximums de résultats affichés
const MAX_SEARCH_RESULTS = 6;

/*
** mode     : false ou true
** onClose  : ferme la modal
*/

const SearchPlayerModal = ({ mode, onClose }) => {

	// Récupération de la table de traduction
    const { t } = useTranslation();

	// Initialisation des hooks vers l'API
	const { data, error, loading, refetch } = useGetUsers();

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;
	

    return (
        <Modal isOpen onClose={onClose} title={t('navigation.search_player')} taille="max-w-2xl min-h-[60vh]">

            <h2 className="mb-4 text-center text-xl">{t('navigation.search_player')}</h2>

            <SearchPlayer data={data} error={error} loading={loading} t={t}/>

        </Modal>
    );
};

export default SearchPlayerModal;


const SearchPlayer = ({data, error, loading, t}) => {

	// Déclaration des hooks de recherche
	const [input, setInput] = useState("");
	const debouncedInput = useDebounce(input, 500);
	const query = debouncedInput.trim();

	// Filtre puis trie les utilisateurs quand `data` ou la recherche change
	const results = useMemo(() => {
		const users = data?.users;
		if (!query || !Array.isArray(users)) return [];

		const normalizedQuery = normalize(query);

		return users
			.filter((user) => normalize(user.user_name).startsWith(normalizedQuery))
			.sort((a, b) => a.user_name.localeCompare(b.user_name))
			.slice(0, MAX_SEARCH_RESULTS);
	}, [data, query]);
	
	if (loading) return <p>{t('common.loading')}</p>;
	if (error) return <p>Erreur {error.status} : {error.message}</p>;

	return (
		<>
			<SearchBar
				placeholder={`${t("navigation.search_player")}...`}
				class_css="search-bar search-bar-yell"
				setInput={setInput}
			/>

			{query ? (
				<div className="w-full border-2 border-yell2 rounded bg-blue1 mt-1 px-1 py-2">
					{results.length > 0 ? (
						results.map((user) => (
							<UserLine key={user.user_name} user={user} />
						))
					) : (
						<p className="text-center">{t("friends.no_result")}</p>
					)}
				</div>
			) : (
				<p className="text-center mt-8">{t("profil.search_phrase")}</p>
			)}
		</>
	);
}
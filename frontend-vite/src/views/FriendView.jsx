/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* FriendView.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/13 12:42:40 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 18:36:32 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState, useMemo, useCallback } from 'react';

import { FaCheck, FaEye } from 'react-icons/fa';
import { TiUserDelete } from "react-icons/ti";
import { RiSwordFill } from "react-icons/ri";

import Header from '../components/template/Header';
import Footer from '../components/template/Footer';
import Subtitle from '../components/atoms/text/Subtitle';
import SearchBar from '../components/molecules/search/SearchBar';
import AddFriendLine from '../components/molecules/friend/AddFriendLine';
import FriendCard from '../components/molecules/friend/FriendCard';
import Text from '../components/atoms/text/Text';

import { useTranslation } from 'react-i18next';
import { useGetUsers } from '../hooks/api/useUser';
import { useSession } from '../hooks/api/useSession';
import { useAcceptFriendRequest, useDeleteFriend, useFriendRequests, useFriends } from '../hooks/api/useFriend';
import useDebounce from '../hooks/utils/useDebounce';
import ChallengeUserModal from '../components/organisms/modal/ChallengeUserModal';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

// Met un str en minuscule et remplace les accents.
// Les accents ne sont normalement pas utilisés en pseudos mais c'est cool de pouvoir chercher avec non ? 
// Si jamais vous trouvez ça pas cool, et bien, tant pis pour vous. Moi je pense que c'est sympa. Après on peut aussi le retirer.
const normalize = (str) => str.toLowerCase();

// Nombre maximums de résultats affichés
const MAX_SEARCH_RESULTS = 5;

// Bon, cette page est littéralement imbuvable en terme de code alors j'ai essayé de la commentée et de l'aérer au plus possible
// Ok j'ai clairement des PTSD quand je dois retourner ici pour lire du code alors déso par avance
export default function FriendView() 
{
	// Déclarations des hooks de sessions et de traduction
	const { t } = useTranslation();
	const session = useSession();
	const currentUserName = session?.user?.user_name;

	// Déclaration des hooks de recherche
	const [input, setInput] = useState("");
	const debouncedInput = useDebounce(input, 500);
	const query = debouncedInput.trim();

	// Déclaration des hooks de demandes à l'API
	const { data, error, loading } = useGetUsers();
	const friendRequests = useFriendRequests();
	const lstFriends = useFriends();

	// Filtre puis trie les utilisateurs quand `data` ou la recherche change
	const results = useMemo(() => {
		const users = data?.users;
		if (!query || !Array.isArray(users)) return [];

		const normalizedQuery = normalize(query);

		return users
			.filter((user) => user.user_name !== currentUserName)
			.filter((user) => normalize(user.user_name).startsWith(normalizedQuery))
			.sort((a, b) => a.user_name.localeCompare(b.user_name))
			.slice(0, MAX_SEARCH_RESULTS);
	}, [data, query, currentUserName]);

	// Filtre les requêtes envoyées par d'autre utilisateurs pour devenir ami
	const filteredRequests = useMemo(() => {
		if (!friendRequests.data?.requestList) return [];
		return friendRequests.data.requestList.filter(req => req.statut === "INVITE_RECEIVED");
	}, [friendRequests.data?.requestList]);

	// Filtre les requêtes envoyées par soi à d'autres gens pour genre devenir ami (vous savez, le truc que les normy ils font)
	const filteredSendRequests = useMemo(() => {
		if (!friendRequests.data?.requestList) return [];
		return friendRequests.data.requestList.filter(req => req.statut === "PENDING");
	}, [friendRequests.data?.requestList]);

	// Ensemble des ids des amis (Set => recherche en O(1) <= c'est de la complexité algorithmiques)
	const friendIds = useMemo(() => {
		const list = lstFriends.data?.friendList ?? [];
		return new Set(list.map(({ user_1: user }) => user.user_id));
	}, [lstFriends.data?.friendList]);

	// Ensemble des ids des personnes à qui on a déjà envoyé une demande
	const pendingIds = useMemo(() => {
		return new Set(filteredSendRequests.map(({ user_1: user }) => user.user_id));
	}, [filteredSendRequests]);

	// Gestion du de la modal de challenge
	const [challengedUser, setChallengedUser] = useState(null);
	const closeChallengeModal = useCallback(() => setChallengedUser(null), []);

	// Return le composant de page principale
	return (
		<div className='flex flex-col min-h-screen'>
			<Header />

			<div className="flex-1 p-5">
				<Subtitle text={t("navigation.friend")} class_css="subtitle mt-1 mb-6" />

				<Text text={t("friends.search_text")} class_css="mb-1 uppercase" />
				<SearchBar
					placeholder={t("friends.search_placeholder")}
					class_css="search-bar search-bar-yell"
					setInput={setInput}
				/>

				{loading && <p>{t("common.loading")}</p>}
				{error && <p>{t("common.error")}</p>}
				{!loading && !error && query && (
					<SearchResults
						results={results}
						friendIds={friendIds}
						pendingIds={pendingIds}
					/>
				)}

				{/* {...friendRequests} est la syntaxe de décomposition (spread) appliquée aux props d’un composant. Elle prend toutes les propriétés de l’objet friendRequests et les passe comme props individuelles. */}
				{/* https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Spread_syntax */}
				
				{!friendRequests.isLoading && filteredRequests.length !== 0 && (
					<FriendRequests 
						{...friendRequests} 
						requestList={filteredRequests} 
					/>
				)}

				{/* Affichage des amis */}
				<Friends
					{...lstFriends}
					open_modal={setChallengedUser}
				/>

				{/* Affichage des demandes en cours */}
				{!friendRequests.isLoading && filteredSendRequests.length !== 0 && (
					<FriendRequestsSend 
						{...friendRequests} 
						requestList={filteredSendRequests} 
					/>
				)}
			</div>
			<ChallengeUserModal
				mode={challengedUser !== null}
				user={challengedUser}
				onClose={closeChallengeModal}
			/>

			<Footer />
		</div>
	);
}

function SearchResults({ results, friendIds, pendingIds }) 
{
	const { t } = useTranslation();

	const getStatut = (user) => {
		if (friendIds.has(user.user_id)) return "FRIEND";
		if (pendingIds.has(user.user_id)) return "PENDING";
		return null;
	};

	return (
		<div className="w-full border-2 border-yell2 rounded bg-blue1 mt-1 p-1">
			{results.length > 0 ? (
				results.map((user) => (
					<AddFriendLine
						key={user.user_name}
						user={user}
						statut={getStatut(user)}
					/>
				))
			) : (
				<p>{t("friends.no_result")}</p>
			)}
		</div>
	);
}

function FriendRequests({ isLoading, error, requestList }) 
{
	const { t } = useTranslation();
	const acceptFriend = useAcceptFriendRequest();

	if (isLoading) return <p>{t("common.loading")}</p>;
	if (error) return <p>{t("common.error")}</p>;
	if (!requestList) return null;

	const handleAccept = (user) => {
		acceptFriend.mutate(user.user_id);
	};

	return (
		<>
			<Text
				text={t("friends.request_received")}
				class_css="mt-10 mb-1 uppercase"
			/>

			<div className="mt-2 grid md:grid-cols-2 gap-4">
				{requestList.length > 0 ? (
					requestList.map(({ user_1: user }) => (
						
						<FriendCard key={user.user_id} user={user}>
							<button className="btn btn-yell flex items-center gap-2 text-xs md:text-sm" onClick={() => handleAccept(user)} >
								<FaCheck />
								{t("friends.accept")}
							</button>
						</FriendCard>
					))
				) : (
					<p>{t("friends.no_result")}</p>
				)}
			</div>
		</>
	);
}

function Friends({ data, isLoading, error, open_modal }) 
{
	const { t } = useTranslation();
	const deleteFriend = useDeleteFriend();

	if (isLoading) return <p>{t("common.loading")}</p>;
	if (error) return <p>{t("common.error")}</p>;
	if (!data) return null;

	const users = data.friendList;

	const handleDelete = (user) => {
		console.log(user)
		deleteFriend.mutate(user.user_id);
	};

	return (
		<>
			<Text
				text={t("friends.lstFriends")}
				class_css="mt-10 mb-1 uppercase"
			/>

			<div className="mt-2 grid md:grid-cols-2 gap-4">
				{users.length > 0 ? (
					users.map(({ user_1: user }) => (
						<FriendCard key={user.user_id} user={user} is_friend={true}>
							<div className='flex items-center gap-2'>
								<button className="btn-icone btn-blue flex items-center gap-2 text-xs md:text-sm" onClick={() => window.location.href=`/profile/${user.user_name}`} >
									<FaEye />
								</button>
								<button className="btn-icone btn-yell flex items-center gap-2 text-xs md:text-sm" onClick={() => open_modal(user)} >
									<RiSwordFill />
								</button>
								<button className="btn-icone btn-red flex items-center gap-2 text-xs md:text-sm" onClick={() => handleDelete(user)} >
									<TiUserDelete />
								</button>
							</div>
						</FriendCard>
					))
				) : (
					<p>{t("friends.no_result")}</p>
				)}
			</div>
			
		</>
	);
}

function FriendRequestsSend({ isLoading, error, requestList }) 
{
	const { t } = useTranslation();

	if (isLoading) return <p>{t("common.loading")}</p>;
	if (error) return <p>{t("common.error")}</p>;
	if (!requestList) return null;

	return (
		<>
			<Text
				text={t("friends.request_send")}
				class_css="mt-10 mb-1 uppercase"
			/>

			<div className="mt-2 grid md:grid-cols-2 gap-4">
				{requestList.length > 0 ? (
					requestList.map(({ user_1: user }) => (
						
						<FriendCard key={user.user_id} user={user}>
							<p className='text-sm italic text-gray-300 text-center'>{t("friends.invite_pending")}</p>
						</FriendCard>
					))
				) : (
					<p>{t("friends.no_result")}</p>
				)}
			</div>
		</>
	);
}
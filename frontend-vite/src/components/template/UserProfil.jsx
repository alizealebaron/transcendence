/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* UserProfil.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/21 17:40:01 by alebaron        #+#    #+#              */
/* Updated: 2026/12/09 15:09:10 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useRef, useState, useCallback } from 'react';

import Subtitle from '../atoms/text/Subtitle';
import Text from '../atoms/text/Text';
import LinkButton from '../atoms/button/LinkButton';

import BorderedAvatar from '../molecules/image/BorderedAvatar';
import StatBox from '../molecules/profile/StatBox';
import ChangeImageButton from '../molecules/image/ChangeImageButton';

import ChallengeUserModal from '../organisms/modal/ChallengeUserModal';
import AvatarCropModal from '../organisms/modal/AvatarCropModal';

import { useTranslation } from 'react-i18next';
import { useSession } from '../../hooks/api/useSession';
import { useUploadAvatar } from "../../hooks/api/useUser";
import { getCroppedFile } from '../../utils/cropImage';
import { useFriendRequests, useFriends, useSendFriendRequest } from '../../hooks/api/useFriend';

import { GiSwordsEmblem } from "react-icons/gi";
import { FaUserPlus, FaCheck } from "react-icons/fa";

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const UserProfil = ({user}) => {

	const { t } = useTranslation();
	const session  = useSession();

	// Ne peux être appelé que si utilisateur connecté ou raise une error
	const hookuseGetFriend = useFriends(session.isAuthenticated);
	const hookuseFriendRequest = useFriendRequests(session.isAuthenticated);
	const hooksendFriendRequest = useSendFriendRequest();

	const winrate = user.user_win + user.user_loose == 0 ? 0 : Math.round((user.user_win / (user.user_loose + user.user_win)) * 100);

	// Pour avoir accès à l'option pour ajouter en ami il faut: être connecté, ne pas être le même user, ne pas déjà avoir le user en ami
	// On ne peut pas s'ajouter en ami soi-même sinon c'est un peu de la schizophrénie et c'est une maladie. (Pas fou).

	// Pour avoir l'accès pour envoyer la bagar à quelqu'un faut déjà être son ami donc on peut pas se bagarrer soi même car on peut pas devenir son propre ami
	const friendList = hookuseGetFriend.data?.friendList ?? [];
	const requestList = hookuseFriendRequest.data?.requestList ?? [];

	const isOwnProfile = session.isAuthenticated && session.user.user_name == user.user_name;

	// "FRIEND" | "PENDING" | "INVITE_RECEIVED" | "NONE"
	let relation = "NONE";
	if (friendList.some((f) => f.user_1.user_id == user.user_id && f.statut == "FRIEND")) {
		relation = "FRIEND";
	} else {
		const req = requestList.find((r) => r.user_1.user_id == user.user_id);
		if (req) relation = req.statut;
	}
	
	const canInteract = session.isAuthenticated && !isOwnProfile;
	const print_add_friend = canInteract && relation == "NONE";
	const print_challenge_btn = canInteract && relation == "FRIEND";


	// Bon là c'est la partie pour gérer l'upload d'image
	// Déjà on définit les valeurs max, on fait le traitement ici pour mieux gérer les traductions
	const MAX_SIZE = 2 * 1024 * 1024; // 2 Mo
	const ALLOWED = ["image/png", "image/jpeg", "image/webp"];

	// Et là c'est plein de variables pour gérer les erreurs et tout le tralala même quand le components reload
	const inputRef = useRef(null);
	const [error, setError] = useState(null);
	const { mutate, isPending } = useUploadAvatar();

	// Le fichier choisi et son URL temporaire pour la preview / le recadrage
	const [pendingFile, setPendingFile] = useState(null);
	const [previewUrl, setPreviewUrl] = useState(null);

	// Gestion du de la modal de challenge
	const [isChallengeModalOpen, setisChallengeModalOpen] = useState(false);
	const closeChallengeModal = useCallback(() => setisChallengeModalOpen(false), []);

	// On nettoie l'URL temporaire (sinon fuite mémoire) et on ferme la modale
	const closeCrop = () => {
		if (previewUrl) URL.revokeObjectURL(previewUrl);
		setPreviewUrl(null);
		setPendingFile(null);
		if (inputRef.current) inputRef.current.value = "";
	};

	// Ensuite on déclare la fonction qui va faire changer l'image (cette goat)
	// Maintenant elle valide juste le fichier puis ouvre la modale de recadrage
	const handleImage = (e) => {
	
		const file = e.target.files?.[0];
		if (!file) return;

		// Validation de mon côté pour mieux gérer les erreurs sinon on récupère les erreurs du serveur
		if (!ALLOWED.includes(file.type)) return setError(t('profil.error.unsupported_format'));
		if (file.size > MAX_SIZE) return setError(t('profil.error.big_image'));
		setError(null);

		setPendingFile(file);
		setPreviewUrl(URL.createObjectURL(file));
	}

	// Quand l'utilisateur valide le recadrage on découpe l'image puis on l'envoie
	const handleCropConfirm = async (croppedAreaPixels) => {
		try {
			const croppedFile = await getCroppedFile(previewUrl, croppedAreaPixels, pendingFile);

			// Le fichier recadré peut être un peu plus gros dans de rares cas, on revérifie
			if (croppedFile.size > MAX_SIZE) return setError(t('profil.error.big_image'));

			mutate(croppedFile, {
				onError: (err) => setError(err.message),
				onSettled: closeCrop
			});
		} catch (err) {
			setError(err.message);
			closeCrop();
		}
	};

	const handleFriend = (currentUser) => {
        hooksendFriendRequest.mutate(currentUser.user_id);
    };

	return (
		<>
			<BorderedAvatar user={user} class_css={"border-avatar border-avatar-yell aspect-square w-40"}>
				{isOwnProfile && (
					<ChangeImageButton
						name="avatar"
						ariaLabel={t("profil.change_avatar")}
						inputRef={inputRef}
						onChange={handleImage}
					/>
				)}
			</BorderedAvatar>
			{error && <p className="text-red-500 text-center text-sm mt-4">{error}</p>}

			{previewUrl && (
				<AvatarCropModal
					imageSrc={previewUrl}
					onCancel={closeCrop}
					onConfirm={handleCropConfirm}
					isPending={isPending}
				/>
			)}
	
			<Subtitle text={user.user_name} class_css={"profil-subtitle subtitle m-3"}/>

			{/* Bouron pour ajouter quelqu'un en ami :D */}
			{ (print_add_friend || canInteract && relation == "INVITE_RECEIVED") && (
				<div className='flex flex-col items-center'>
					<LinkButton 
						label={ print_add_friend ?
							(<><FaUserPlus />{t('profil.addfriend')}</>) :
							(<><FaCheck />{t('profil.accept_friend')}</>)
						}
						class_css="btn btn-yell text-center content-center"
						onclick={() => handleFriend(user)}
					/>
				</div>	
			)}

			{/* Text si jamais on a déjà reçu une demande de la part du boug ou si on a envoyé une demande */}
			{ canInteract && relation == "PENDING" && (
				<div className='flex flex-col items-center'>
					<Text text={<><FaCheck/>{t('friends.request_already_send')}</>} class_css="opacity-70 cursor-not-allowed flex items-center justify-center gap-2 font-bold py-1 px-3 rounded bg-yellow-600 text-center"/>
				</div>
			)}

			{/* Bouton pour envoyer une demande de BAGAR BOOOM BRRR PEW PEW PEW POOOOW PEW PEW PEW */}
			{ print_challenge_btn && (
				<div className='flex flex-col items-center'>
					
					<LinkButton
						label={<><GiSwordsEmblem />{t('profil.challenge')}</>}
						class_css="btn btn-red text-center content-center"
						onclick={() => setisChallengeModalOpen(true)}
					/>
				</div>
			)}

			<Text text={"Elo: "+ user.user_elo} class_css="text-center mt-5"/>
			
			<div className="grid grid-cols-2 gap-5 m-3">
				<StatBox stat={user.user_win} text={t('profil.win')} stat_css="atoms-text-yell"/>
				<StatBox stat={user.user_loose} text={t('profil.loose')} stat_css="atoms-text-red"/>
			</div>
			<StatBox stat={winrate + "%"} text={t('profil.winrate')} class_css="mx-3" stat_css="atoms-text-blue"/>
			<ChallengeUserModal mode={isChallengeModalOpen} onClose={closeChallengeModal} user={user} isAuthenticated={session.isAuthenticated}/>
		</>
	);
};

export default UserProfil;
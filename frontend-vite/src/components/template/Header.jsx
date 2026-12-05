/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Header.jsx                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/01 15:16:46 by alebaron        #+#    #+#              */
/* Updated: 2026/12/05 08:59:35 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import React, { useState, useCallback } from 'react';

// Atoms
import Text from '../atoms/text/Text';
import LinkButton from '../atoms/button/LinkButton';

// Molecules
import LoginButton from '../molecules/header/LoginButton';
import TitleMolecules from '../molecules/header/TitleMolecules';
import BorderedAvatar from '../molecules/image/BorderedAvatar';

// Organisms
import AuthModal from '../organisms/modal/AuthModal';
import ChatModal from '../organisms/modal/ChatModal';
import BattleModal from '../organisms/modal/BattleModal';
import BurgerNavigation from '../organisms/home/BurgerNavigation';

// Icones
import { IoIosChatboxes } from "react-icons/io";
import { GiSwordsEmblem } from "react-icons/gi";

// Hooks
import { useSession } from '../../hooks/api/useSession';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Header = () => {

	// null = modal fermée | 'login' | 'register'
	const [authMode, setAuthMode] = useState(null);
	const closeModal = useCallback(() => setAuthMode(null), []);

	// Gestion du HAMBURGER (Spécialité allemande exportée au états unis dans les années 1950 à peu près miam miam)
	const [isHamburgerOpen, setisHamburgerOpen] = useState(false);
	const closeHamburger = useCallback(() => setisHamburgerOpen(false), []);

	// Gestion du CHAT (Animal de compagnie plutôt mignon qui a été domestiqué il y a environ 10 000 ans, donc un peu avant le hamburger)
	const [isChatOpen, setisChatOpen] = useState(false);
	const closeChat = useCallback(() => setisChatOpen(false), []);

	// Gestion de la BAGAR (Ahah, imagine fautdrait genre gérer des websocket là-dedans :)
	const [isBagarOpen, setisBagarOpen] = useState(false);
	const closeBagar = useCallback(() => setisBagarOpen(false), []);

	// Récupération des informations de la session (les cookies, décidément l'html ça donne faim entre ça et les HAMBURGERS)
	const { user, error, isAuthenticated, isLoading } = useSession();

	return (
		<>
			<header className="sticky top-0 z-50 flex justify-between items-center px-3 py-4 bg-blue1">
				<a href="/"><TitleMolecules class_css="flex items-center gap-5"/></a>

				{!isLoading && (isAuthenticated ? (
					// <BurgerMenu class_css="flex items-center" color="#F0F5FA" isOpen={isHamburgerOpen} setIsOpen={setisHamburgerOpen}/>
					<div className='flex items-center gap-5'>
						<LinkButton label={<GiSwordsEmblem />} class_css="text-3xl text-yell3 cursor-pointer" ariaLabel="bagar button" onclick={() => setisBagarOpen((open) => !open)}/>
						<LinkButton label={<IoIosChatboxes />} class_css="text-3xl text-yell3 cursor-pointer" ariaLabel="chat button" onclick={() => setisChatOpen((open) => !open)}/>
						<button
							type="button"
							aria-label="Open navigation menu"
							aria-expanded={isHamburgerOpen}
							className='flex gap-3 items-center cursor-pointer'
							onClick={() => setisHamburgerOpen((open) => !open)}>
							<Text text={user.user_name} />
							<BorderedAvatar
								user={user}
								class_css="border-avatar border-avatar-yell aspect-square w-12"
							/>
						</button>
					</div>
				) : (
					<LoginButton	
						class_css="flex items-center gap-3"
						onLogin={() => setAuthMode('login')}
						onRegister={() => setAuthMode('register')}
					/>
				))}

			</header>

			<BurgerNavigation mode={isHamburgerOpen} onClose={closeHamburger}></BurgerNavigation>
			<AuthModal mode={authMode} onClose={closeModal} onSwitch={setAuthMode}/>
			{!isLoading && !error && <ChatModal mode={isChatOpen} onClose={closeChat} user={user}></ChatModal>}
			<BattleModal mode={isBagarOpen} onClose={closeBagar} />
		</>
	);
};

export default Header;
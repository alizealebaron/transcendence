/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Header.jsx                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/01 15:16:46 by alebaron        #+#    #+#              */
/* Updated: 2026/11/03 16:38:04 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */


import React, { useState, useCallback } from 'react';
import LoginButton from '../molecules/LoginButton';
import TitleMolecules from '../molecules/TitleMolecules';
import LanguageSwitcher from '../molecules/LanguageSwitcher';
import AuthModal from '../organisms/AuthModal';
import BurgerNavigation from '../organisms/BurgerNavigation';
import { useSession } from '../../hooks/useSession';
import BurgerMenu from '../atoms/BurgerMenu';
import BorderedAvatar from '../molecules/BorderedAvatar';
import Text from '../atoms/Text';
import LinkButton from '../atoms/LinkButton';
import { IoChatboxEllipses } from "react-icons/io5";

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

	// Récupération des informations de la session (les cookies, décidément l'html ça donne faim entre ça et les HAMBURGERS)
	const { user, isAuthenticated, isLoading } = useSession();

    return (
        <>
            <header className="sticky top-0 z-50 flex justify-between items-center px-3 py-4 bg-blue1">
                <a href="/"><TitleMolecules class_css="flex items-center gap-5"/></a>

				{!isLoading && (isAuthenticated ? (
                    // <BurgerMenu class_css="flex items-center" color="#F0F5FA" isOpen={isHamburgerOpen} setIsOpen={setisHamburgerOpen}/>
					<div className='flex items-center gap-5'>
						<LinkButton label={<IoChatboxEllipses />} class_css="text-3xl text-yell3" ariaLabel="chat button"/>
						<button
							type="button"
							aria-label="Open navigation menu"
							aria-expanded={isHamburgerOpen}
							className='flex gap-3 items-center'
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
        </>
    );
};

export default Header;
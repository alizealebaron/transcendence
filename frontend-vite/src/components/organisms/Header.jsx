/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* Header.jsx                                        :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 13:02:26 by alebaron        #+#    #+#              */
/* Updated: 2026/10/16 13:24:42 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useState, useCallback } from 'react';
import LoginButton from '../molecules/LoginButton';
import TitleMolecules from '../molecules/TitleMolecules';
import LanguageSwitcher from '../molecules/LanguageSwitcher';
import AuthModal from './AuthModal';

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const Header = () => {
    // null = modal fermée | 'login' | 'register'
    const [authMode, setAuthMode] = useState(null);
    const closeModal = useCallback(() => setAuthMode(null), []);

    return (
        <>
            <header className="flex justify-between items-center px-3 py-4 bg-blue1">
                <a href="/"><TitleMolecules class_css="flex items-center gap-5"/></a>
                <LanguageSwitcher />
                <LoginButton
                    class_css="flex items-center gap-3"
                    onLogin={() => setAuthMode('login')}
                    onRegister={() => setAuthMode('register')}
                />
            </header>
            <AuthModal mode={authMode} onClose={closeModal} onSwitch={setAuthMode}/>
        </>
    );
};

export default Header;
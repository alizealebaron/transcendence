/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* index.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/02 17:04:27 by alebaron        #+#    #+#              */
/* Updated: 2026/10/02 17:44:21 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                                Import                               | */
/* +---------------------------------------------------------------------+ */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import fr from './fr.json';
import en from './en.json';
import es from './es.json';
import de from './de.json';
import zu from './zu.json';

/* +---------------------------------------------------------------------+ */
/* |                               Language                              | */
/* +---------------------------------------------------------------------+ */

i18n.use(LanguageDetector).use(initReactI18next).init(
{
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      es: { translation: es },
      de: { translation: de },
      zu: { translation: zu },
    },
    fallbackLng: 'en',  // langue utilisée par défaut
    supportedLngs: ['fr', 'en', 'de', 'es', 'zu'],
    interpolation: { escapeValue: false },
});

// Garde l'attribut <html lang="..."> à jour
i18n.on('languageChanged', (lng) => { document.documentElement.lang = lng; });

export default i18n;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PrivacyPolice.jsx                                 :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/*   By: alebaron, rruiz, tcolson, ancourti, ema +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/*   Created: 2026/10/03 09:03:04 by alebaron        #+#    #+#             */
/*   Updated: 2026/10/09 00:00:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/organisms/Header';
import Footer from '../components/organisms/Footer';
import './PrivacyPolice.css';

export default function PrivacyView() {
  const { t } = useTranslation();
  const sections = t('privacy.sections', { returnObjects: true });

  return (
    <>
      <Header />
      <main className="privacy-page">
        <article className="privacy-content">
          <h1>{t('privacy.title')}</h1>
          <p>{t('privacy.updated')}</p>
          <p>{t('privacy.intro')}</p>
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p>{t('privacy.contact')}</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
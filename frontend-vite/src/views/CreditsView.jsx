/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* CreditsView.jsx                                   :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/12/01 13:27:29 by alebaron        #+#    #+#              */
/* Updated: 2026/12/01 13:32:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/template/Header';
import Footer from '../components/template/Footer';

/* +---------------------------------------------------------------------+ */
/* |                               View                                  | */
/* +---------------------------------------------------------------------+ */

export default function CreditsView() {
	const { t } = useTranslation();
	const sections = t('credits.sections', { returnObjects: true });

	return (
		<>
			<Header />
			<main className="min-h-screen bg-gradient-to-b from-blue0 via-blue1 to-blue0 px-4 py-8 text-whit1 sm:px-5 sm:py-12 text-justify">
				<article className="mx-auto max-w-[80rem] rounded-2xl p-6 [overflow-wrap:anywhere] sm:p-10 sm:leading-[1.75]">
					<h1 className="mb-3 text-center font-['stormgust',sans-serif] text-2xl text-yell3 sm:text-4xl">
						{t('credits.title')}
					</h1>

					<p className="mb-6 text-center text-sm text-whit1/60">
						{t('credits.updated')}
					</p>

					<p className="my-3 text-lg text-whit1/90">
						{t('credits.intro')}
					</p>

					{sections.map((section) => (
						<section key={section.title}>
							<h2 className="mb-4 mt-10 border-b-2 border-yell2/70 pb-2 text-[1.4rem] font-semibold leading-snug text-whit1 sm:text-[1.65rem]">
								{section.title}
							</h2>

							{section.paragraphs?.map((paragraph) => (
								<p key={paragraph} className="my-3 text-whit1/80">
									{paragraph}
								</p>
							))}

							{section.bullets && (
								<ul className="mb-4 mt-3 list-disc space-y-2 pl-6 text-whit1/80 marker:text-yell2">
									{section.bullets.map((bullet) => (
										<li key={bullet} className="pl-1">
											{bullet}
										</li>
									))}
								</ul>
							)}
						</section>
					))}

					<p className="mt-10 rounded-xl border text-center border-yell3 bg-blue2/50 p-4 text-whit1/90">
						{t('credits.contact')}
					</p>
				</article>
			</main>
			<Footer />
		</>
	);
}
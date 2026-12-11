/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* ItemsModal.jsx                                    :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/23 17:08:34 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 12:15:13 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import React, { useMemo, useState } from 'react';

import Modal from '../../molecules/modal/Modal';
import ObjectImage from '../../atoms/image/ObjectImage';
import SearchBar from '../../molecules/search/SearchBar';

import { capitalizeAndSpace, capitalizeFirst, normalize } from '../../../utils/utils';

import { useTranslation } from 'react-i18next';
import { useGetAllItems } from '../../../hooks/api/useItem';
import useDebounce from '../../../hooks/utils/useDebounce';

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

const ItemsModal = ({ mode, onClose, onSelect }) => {

	// Hook
	const { t } = useTranslation();
	const { data, error, isPending } = useGetAllItems();

	// Déclaration des hooks de recherche
	const [input, setInput] = useState("");
	const debouncedInput = useDebounce(input, 500);
	const query = debouncedInput.trim().toLowerCase();

	const items = data?.objList ?? [];
	
	// Filtre puis trie les résultats quand `data` ou la recherche change
	const results = useMemo(() => {
		if (!query) return items;

		const normalizedQuery = normalize(query);

		return items
			.filter((item) => normalize(item.obj_name).includes(normalizedQuery))
			.sort((a, b) => a.obj_name.localeCompare(b.obj_name));
	}, [items, query]);

	// Reset et ferme la modal
	const closeAndReset = () => {
		setInput("");
		onClose();
	}

	// Traitement du loading et de la non modal
	if (!mode) return null;
	if (isPending) { return (<div>{t('common.loading')}</div>) }
	if (error) { return (<div>{t('common.error')}</div>) }

	// Retour du composant
	return (
		<Modal isOpen onClose={closeAndReset} title={t('teambuilder.info.select_item')} taille='max-w-2xl'>

			<h2 className="mb-4 text-center text-xl">{t('teambuilder.info.select_item')}</h2>

			<SearchBar
				placeholder={t("teambuilder.info.search_item")}
				class_css="search-bar search-bar-yell"
				setInput={setInput}
				autofocus={true}
			/>

			{/* Liste scrollable */}
			<ul className="mt-4 max-h-[60vh] overflow-y-auto rounded-lg bg-blue2 divide-y divide-white/10">
				{results.length === 0 && (
					<li className="p-4 text-center text-sm text-gray-400">
						{t('common.no_result')}
					</li>
				)}

				{results.map((item) => (
					<li key={item.obj_id}>
						<button
							type="button"
							onClick={() => onSelect(item.obj_id, item.obj_name)}
							className="flex w-full items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-white/5"
						>
							{/* Image */}
							<ObjectImage
								class_css="h-8 w-8 shrink-0 object-contain"
								obj_name={item.obj_name}
							/>

							{/* Texte */}
							<div className="min-w-0 flex-1">
								<span className="font-bold text-white">
									{capitalizeAndSpace(item.obj_name)}
								</span>
								<p className="text-xs text-gray-400">
									{item.obj_description}
								</p>
							</div>
						</button>
					</li>
				))}
			</ul>

		</Modal>
	);
};

export default ItemsModal;
/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* MoveModal.jsx                                     :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/25 09:48:33 by alebaron        #+#    #+#              */
/* Updated: 2026/11/25 13:52:48 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { useMemo, useState } from "react";
import {
	useTable,
	tableFeatures,
	columnFilteringFeature,
	columnVisibilityFeature,
	rowSortingFeature,
	createFilteredRowModel,
	createSortedRowModel,
	createColumnHelper,
	filterFns,
	sortFns,
	flexRender,
} from "@tanstack/react-table";

import Modal from '../../molecules/modal/Modal';
import SearchBar from '../../molecules/search/SearchBar';
import TypeBadge from '../../atoms/text/TypeBadge';
import MoveTypeImage from '../../atoms/image/MoveTypeImage';

import { capitalizeAndSpace, capitalizeFirst, normalize } from '../../../utils/utils';

import { useTranslation } from 'react-i18next';
import useDebounce from '../../../hooks/utils/useDebounce';
import Text from "../../atoms/text/Text";

/* +---------------------------------------------------------------------+ */
/* |                             Constantes                              | */
/* +---------------------------------------------------------------------+ */

const TYPES = [
	"normal", "water", "grass", "ice", "fire", "electric", "fighting", "poison",
	"ground", "flying", "psychic", "bug", "rock", "ghost", "dragon", "dark",
	"steel", "fairy",
];

const CATEGORIES = ["physical", "special", "status"];
const NUMERIC_COLS = ["atk_power", "atk_precision", "atk_pp"];

// Tanstack table V9
const features = tableFeatures({
	columnFilteringFeature,
	columnVisibilityFeature,
	rowSortingFeature,
	filteredRowModel: createFilteredRowModel(),
	sortedRowModel: createSortedRowModel(),
	filterFns,
	sortFns,
});

const columnHelper = createColumnHelper();
const equalsFilter = (row, columnId, value) => row.getValue(columnId) === value;
const nameFilter = (row, columnId, value) => normalize(row.getValue(columnId)).includes(value);

// Déclarations des colonnes de mon tableau pour après
// On déclare avant le components car tanstack table
const columns = columnHelper.columns(
[
	columnHelper.accessor((row) => row.type.type_name, {
		id: "type",
		header: "Type",
		enableSorting: false,
		filterFn: equalsFilter,
		cell: (info) => (
			<TypeBadge type={info.getValue()} class_css="type_badge_little" />
		),
	}),
	columnHelper.accessor("atk_name", {
		id: "atk_name",
		header: "Move",
		filterFn: nameFilter,
		cell: (info) => (
			<div className="min-w-0">
				<div className="flex items-center gap-2 font-bold text-white">
					{capitalizeAndSpace(info.getValue())}
					<MoveTypeImage category={info.row.original.atk_category} />
				</div>
				<p className="text-xs text-gray-400">
					{info.row.original.atk_description}
				</p>
			</div>
		),
	}),
	// Colonne masquée : sert uniquement au filtre par catégorie
	columnHelper.accessor("atk_category", {
		id: "atk_category",
		enableSorting: false,
		filterFn: equalsFilter,
	}),
	columnHelper.accessor((row) => row.atk_power ?? undefined, {
		id: "atk_power",
		header: "PWR",
		sortDescFirst: true,
		sortUndefined: "last",
		cell: (info) => info.getValue() ?? "—",
	}),
	columnHelper.accessor((row) => row.atk_precision ?? undefined, {
		id: "atk_precision",
		header: "ACC",
		sortDescFirst: true,
		sortUndefined: "last",
		cell: (info) => (info.getValue() != null ? `${info.getValue()}%` : "—"),
	}),
	columnHelper.accessor("atk_pp", {
		id: "atk_pp",
		header: "PP",
		sortDescFirst: true,
	}),
]);

/* +---------------------------------------------------------------------+ */
/* |                              Molecule                               | */
/* +---------------------------------------------------------------------+ */

/*
** mode     : false || index de l'attaque à modifier (Me permet d'éviter une autre variable)
** onClose  : ferme la modal
** onSelect : Sélectionne le move et l'enregistre si tout se passe bien
** attacks  : Récupération des attaques disponible pour le pokémon (évite un enième appel api)
*/

const MoveModal = ({ mode, onClose, onSelect, attacks }) => {

	// === Déclaration des hooks === //

	const { t } = useTranslation();

	// Hook de recherche (barre de recherche) //
	const [input, setInput] = useState("");
	const debouncedInput = useDebounce(input, 500);
	const query = normalize(debouncedInput.trim().toLowerCase());

	// Hook de filtre //
	const [category, setCategory] = useState(null);
	const [type, setType] = useState(null);
	const [sorting, setSorting] = useState([{ id: "atk_name", desc: false }]);

	// Reformate la data récupérée {atk: atk_id, atk {...} devient simplement atk}
	const data = useMemo(() => attacks.map((a) => a.atk), [attacks]);

	const columnFilters = useMemo(() => {
		const filters = [];
		if (query) filters.push({ id: "atk_name", value: query });
		if (category) filters.push({ id: "atk_category", value: category });
		if (type) filters.push({ id: "type", value: type });
		return filters;
	}, [query, category, type]);

	// Hook de construction de la table //
	const table = useTable({
		features,
		columns,
		data,
		getRowId: (row) => String(row.atk_id),
		state: {
			sorting,
			columnFilters,
			columnVisibility: { atk_category: false },
		},
		onSortingChange: setSorting,
	});

	// Reset des données à la fermeture //
	const closeAndReset = () => {
		setInput("");
		setCategory(null);
		setType(null);
		onClose();
	};

	// === Fermeture de la modal si mode = null, après les hooks === //
	if (mode == null) return null;

	const rows = table.getRowModel().rows;
	return (
		<Modal isOpen onClose={closeAndReset} title={t("teambuilder.info.select_move")} taille="max-w-2xl md:min-h-[90vh]">
			<h2 className="mb-4 text-center text-xl">{t("teambuilder.info.select_move")}</h2>

			<SearchBar
				placeholder={t("teambuilder.info.search_move")}
				class_css="search-bar search-bar-yell"
				setInput={setInput}
				autofocus={true}
			/>

			<div className="mt-3 flex flex-wrap gap-2">
				{CATEGORIES.map((c) => (
					<button
						key={c}
						type="button"
						onClick={() => setCategory((prev) => (prev === c ? null : c))}
						className={`flex items-center justify-between gap-2 rounded border px-3 py-1 text-xs capitalize ${
							category === c ? "border-yellow-400 bg-white/10" : "border-white/20"
						}`}
					>
						<MoveTypeImage category={c} />
						{c}
					</button>
				))}
			</div>

			<div className="mt-2 flex flex-wrap gap-1">
				{TYPES.map((tp) => (
					<button
						key={tp}
						type="button"
						onClick={() => setType((prev) => (prev === tp ? null : tp))}
						className={`rounded text-[11px] capitalize`}
					>
						<TypeBadge type={tp} class_css={`type_badge_move ${type === tp ? "border border-2 border-yellow-400" : "border border-2 border-white/20 opacity-80"}`}/>
					</button>
				))}
			</div>

			<div className="mt-4 max-h-[60vh] overflow-y-auto rounded-lg bg-blue2">
				<table className="w-full text-left text-sm">
					<thead className="sticky top-0 z-10 bg-blue2 text-xs uppercase text-gray-400">
						{table.getHeaderGroups().map((hg) => (
							<tr key={hg.id}>
								{hg.headers.map((header) => {
									// v9 : toujours appeler les méthodes sur l'instance (header.column.xxx)
									const canSort = header.column.getCanSort();
									const sorted = header.column.getIsSorted();
									return (
										<th
											key={header.id}
											onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
											className={`px-4 py-2 font-medium ${
												canSort ? "cursor-pointer select-none hover:text-white" : ""
											} ${NUMERIC_COLS.includes(header.id) ? "text-right" : ""}`}
										>
											{flexRender(header.column.columnDef.header, header.getContext())}
											{sorted === "asc" && " ↑"}
											{sorted === "desc" && " ↓"}
										</th>
									);
								})}
							</tr>
						))}
					</thead>

					<tbody className="divide-y divide-white/10">
						{rows.length === 0 && (
							<tr>
								<td colSpan={5} className="p-4 text-center text-sm text-gray-400">
									{t("common.no_result")}
								</td>
							</tr>
						)}

						{rows.map((row) => (
							<tr
								key={row.id}
								onClick={() => {
									onSelect(row.original, mode);
									closeAndReset();
								}}
								className="cursor-pointer transition-colors hover:bg-white/5"
							>
								{row.getVisibleCells().map((cell) => (
									<td
										key={cell.id}
										className={`px-4 py-3 ${
											NUMERIC_COLS.includes(cell.column.id) ? "text-right tabular-nums" : ""
										}`}
									>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Modal>
	);
};

export default MoveModal;

// Ancienne version, toute moche mdr
// const MoveModal = ({ mode, onClose, onSelect, attacks }) => {

// 	// // Hook
// 	const { t } = useTranslation();

// 	// Déclaration des hooks de recherche
// 	const [input, setInput] = useState("");
// 	const debouncedInput = useDebounce(input, 500);
// 	const query = debouncedInput.trim().toLowerCase();
	
// 	// Filtre puis trie les résultats quand `data` ou la recherche change
// 	const results = useMemo(() => {
// 		if (!query) return attacks;

// 		const normalizedQuery = normalize(query);

// 		return attacks
// 			.filter((atk) => normalize(atk.atk_name).includes(normalizedQuery))
// 			.sort((a, b) => a.atk_name.localeCompare(b.atk_name));
// 	}, [attacks, query]);

// 	// Reset et ferme la modal
// 	const closeAndReset = () => {
// 		setInput("");
// 		onClose();
// 	}

// 	// Traitement de la non modal après les hooks car règle de react
// 	if (!mode) return null;

// 	console.log(results);

// 	// Retour du composant
// 	return (
// 		<Modal isOpen onClose={closeAndReset} title={t('teambuilder.info.select_move')} taille='max-w-2xl'>

// 			<h2 className="mb-4 text-center text-xl">{t('teambuilder.info.select_move')}</h2>

// 			<SearchBar
// 				placeholder={t("teambuilder.info.search_move")}
// 				class_css="search-bar search-bar-yell"
// 				setInput={setInput}
// 				autofocus={true}
// 			/>

// 			{/* Liste scrollable  */}
// 			<ul className="mt-4 max-h-[60vh] overflow-y-auto rounded-lg bg-blue2 divide-y divide-white/10">
// 				{results.length === 0 && (
// 					<li className="p-4 text-center text-sm text-gray-400">
// 						{t('common.no_result')}
// 					</li>
// 				)}

// 				{results.map((atk) => (
// 					<li key={atk.atk.atk_id}>
// 						<button
// 							type="button"
// 							// onClick={() => onSelect(item.obj_id, item.obj_name)}
// 							className="flex w-full items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-white/5"
// 						>
// 							<div className="min-w-0 flex-1">
// 								<span className="font-bold text-white">
// 									{capitalizeAndSpace(atk.atk.atk_name)}
// 									<TypeBadge type={atk.atk.type.type_name} class_css="type_badge_little"/>
// 									<MoveTypeImage category={atk.atk.atk_category} />
// 								</span>
// 								<p className="text-xs text-gray-400">
// 									{atk.atk.atk_description}
// 								</p>
// 							</div>
// 						</button>
// 					</li>
// 				))}
// 			</ul> 

// 		</Modal>
// 	);
// };

// export default MoveModal;
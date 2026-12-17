/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* PokemonTable.jsx                                  :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/11/19 16:44:32 by alebaron        #+#    #+#              */
/* Updated: 2026/12/16 13:57:41 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

// React
import { useMemo, useState } from 'react';

// Tablo
import {
	columnFilteringFeature,
	createFilteredRowModel,
	createSortedRowModel,
	rowSortingFeature,
	sortFn_alphanumeric,
	sortFn_text,
	tableFeatures,
	useTable,
	rowPaginationFeature,
	createPaginatedRowModel,
} from '@tanstack/react-table';

// Composants
import PokemonName from '../../molecules/pokemon/PokemonName';
import SearchBar from '../../molecules/search/SearchBar';
import TypeBadge from '../../atoms/text/TypeBadge';

// Utils
import { capitalizeAndSpace, capitalizeFirst } from '../../../utils/utils';

// Hooks
import { useTranslation } from 'react-i18next';
import useDebounce from '../../../hooks/utils/useDebounce';

/* +---------------------------------------------------------------------+ */
/* |                    Configuration de la table                        | */
/* +---------------------------------------------------------------------+ */

// C'est probablement un des gros morceau du teambuilder donc j'ai essayé de le commenter au mieux
// J'utilise tanstack table en v9 pour m'aider à trier les colonnes et le tableau plus facilement

// V9 : on déclare explicitement les fonctionnalités utilisées
// Changement par rapport à la v8
// https://tanstack.com/table/latest/docs/framework/react/guide/migrating
const features = tableFeatures({
	rowSortingFeature,
	columnFilteringFeature,
	sortedRowModel: createSortedRowModel(),
	filteredRowModel: createFilteredRowModel(),
	sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
	rowPaginationFeature,
	paginatedRowModel: createPaginatedRowModel(),
});

// Compare deux colonnes dont la valeur est un tableau de chaînes (types, talents)
const compareJoined = (a, b, id) => a.getValue(id).join('/').localeCompare(b.getValue(id).join('/'));

// Permet de mettre une couleur pour les statistiques afin de les comparer facilement
// Rouge (faible) -> cyan (très haute), façon Showdown
const statColor = (v) => `hsl(${Math.floor((v * 180) / 255)}, 70%, 55%)`;

// Colonne de statistiques, prend en paramètre info et lui attribue sa couleur
// Fait de façon modulaire car toutes les stats fonctionne de la même façon
const statColumn = (key, id, header) => ({
	id,
	accessorKey: key,
	header,
	sortDescFirst: true, // premier clic : du plus grand au plus petit
	cell: (info) => (
		<span className="tabular-nums" style={{ color: statColor(info.getValue()) }}>
			{info.getValue()}
		</span>
	),
});

// Différentes colonnes de base stat, techniquement on pourrait même en rajouter si besoin
const STAT_IDS = new Set(['hp', 'atk', 'def', 'spa', 'spd', 'spe', 'bst']);

// Colonnes visibles sur mobile ; les autres n'apparaissent qu'à partir de sm (640px)
const MOBILE_IDS = new Set(['name', 'types']);
const mobileClass = (id) => (MOBILE_IDS.has(id) ? '' : 'hidden sm:table-cell');

// Là on définit toutes nos colonnes de notre tableau et les informations qu'on va récupérer depuis la db
const getColumns = (t) => [
	{
		id: 'name',
		accessorKey: 'pkm_name',
		header: t('teambuilder.table.name'),
		sortFn: 'text',
		cell: (info) => {
			const p = info.row.original;
			return <PokemonName pkm_name={capitalizeAndSpace(p.pkm_name)} pkm_num={p.pkm_id} class_css="pkm_name" />;
		},
	},
	{
		id: 'types',
		header: t('teambuilder.table.types'),
		accessorFn: (p) => p.types.map((t) => t.type.type_name),
		sortFn: compareJoined, // Le pokémon doit avoir TOUS les types sélectionnés (comme Showdown)
		filterFn: (row, columnId, selected) => selected.every((t) => row.getValue(columnId).includes(t)),
		cell: (info) => (
			<div className="flex flex-nowrap items-center gap-1">
				{info.getValue().map((name) => (
					<TypeBadge key={name} type={name} class_css="type_badge_little" />
				))}
			</div>
		),
	},
	{
		id: 'abilities',
		header: t('teambuilder.table.abilities'),
		// Talents normaux d'abord, talent caché en dernier
		accessorFn: (p) => [...p.abilities].sort((a, b) => a.is_hidden - b.is_hidden).map((a) => a.abi.abi_name),
		sortFn: compareJoined,
		cell: (info) => {
			const hidden = new Set(info.row.original.abilities.filter((a) => a.is_hidden).map((a) => a.abi.abi_name));
			return info.getValue().map((name) => (
				<div key={name} className={`text-xs ${hidden.has(name) ? 'italic opacity-70' : ''}`}>
					{capitalizeFirst(name.replace(/-/g, ' '))}{hidden.has(name) && ' (H)'}
				</div>
			));
		},
	},
	statColumn('pkm_pv', 'hp', 'PV'),
	statColumn('pkm_atk', 'atk', 'Atk'),
	statColumn('pkm_def', 'def', 'Def'),
	statColumn('pkm_spatk', 'spa', 'SpA'),
	statColumn('pkm_spdef', 'spd', 'SpD'),
	statColumn('pkm_spd', 'spe', 'Spe'),
	statColumn('pkm_bst', 'bst', 'BST'),
];

// Fonction pour mettre tout en minuscule pour comparer
const normalize = (str) => str.toLowerCase();

/* +---------------------------------------------------------------------+ */
/* |                             Organisme                               | */
/* +---------------------------------------------------------------------+ */

const PokemonTable = ({ pokemons, handleClick, mode, input, setInput }) => {

	// == Hook de traduction == //
	const { t } = useTranslation();

	// Déclaration des hooks de recherche
	const debouncedInput = useDebounce(input, 500);
	const query = debouncedInput.trim();

	// Filtre puis trie les pokemon quand `data` ou la recherche change
	const results = useMemo(() => {
		const lst_pokemon = pokemons;
		if (!query || !Array.isArray(lst_pokemon)) return lst_pokemon;

		const normalizedQuery = normalize(query);

		return lst_pokemon
			.filter((pkm) => normalize(pkm.pkm_name).includes(normalizedQuery))
			.sort((a, b) => a.pkm_name.localeCompare(b.pkm_name));
	}, [pokemons, query]);

	// Permet d'avoir les colonnes traduites si on change de langue
	const columns = useMemo(() => getColumns(t), [t]);

	const table = useTable({
		features,
		columns,
		data: results, // doit avoir une référence stable (ok avec TanStack Query)
		initialState: {
			sorting: [{ id: 'name', desc: false }],
			pagination: { pageIndex: 0, pageSize: 50 },
		},
	});

	// Types réellement présents dans les données, triés par type_id
	const allTypes = useMemo(() => {
		const map = new Map();
		pokemons.forEach((p) => p.types.forEach(({ type }) => map.set(type.type_id, type.type_name)));
		return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([, name]) => name);
	}, [pokemons]);

	// Return si jamais on a aucun mode.
	// Le return doit se faire après la déclaration des hooks !!!
	// https://www.reddit.com/r/reactjs/comments/xnh3t5/how_to_troubleshoot_rendered_more_hooks_than/
	if (!mode) return null;

	const typesColumn = table.getColumn('types');
	const selected = typesColumn.getFilterValue() ?? [];

	const toggleType = (name) => {
		const next = selected.includes(name) ? selected.filter((t) => t !== name) : [...selected, name];
		typesColumn.setFilterValue(next.length ? next : undefined);
	};

	const pageIndex = table.state.pagination.pageIndex;
	const currentPage = pageIndex + 1;
	const pageCount = table.getPageCount();
	const canGoPrevious = table.getCanPreviousPage();
	const canGoNext = table.getCanNextPage();
	const hasSeveralPages = pageCount > 1;

	return (
		<div className="w-full min-w-0">

			{ /* Affichage des boutons de types pour faire le tri */ }
			<div className="grid grid-cols-1 md:flex md:flex-wrap md:items-center md:justify-between gap-2">

				<SearchBar
					placeholder={t("teambuilder.search_pokemon")}
					class_css="search-bar search-bar-full search-bar-yell md:w-8/10"
					setInput={setInput}
					autofocus={true}
				/>
		
				<div className="grid grid-cols-3 place-items-center gap-3 md:flex md:flex-wrap md:items-center md:justify-center md:w-full lg:w-auto">
				{allTypes.map((name) => <button
						key={name}
						type="button"
						onClick={() => toggleType(name)}
						aria-pressed={selected.includes(name)}
						className={`flex appearance-none border-0 bg-transparent p-0 text-inherit cursor-pointer ${selected.length === 0 || selected.includes(name) ? '' : 'opacity-30'}`}
					>
						<TypeBadge type={name} class_css="type_badge_little" />
					</button>)
				}
				{selected.length > 0 && (
					<button type="button" onClick={() => typesColumn.setFilterValue(undefined)} className="ml-2 text-xs underline">
						{t("common.reset")}
					</button>
				)}
				</div>

				{ /* Affichage du nombre total de pokémon affiché */ }
				<p className="text-xs my-2 text-center">{table.getRowModel().rows.length} Pokémon(s)</p>
			</div>

			<div className="overflow-x-auto">
				<table className="w-full border-separate border-spacing-y-1 text-sm">
					<thead>
						{table.getHeaderGroups().map((headerGroup) => (
							<tr key={headerGroup.id} className="text-xs">
								{headerGroup.headers.map((header) => {
									const sorted = header.column.getIsSorted(); // 'asc' | 'desc' | false
									return (
										<th
											key={header.id}
											scope="col"
											aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}
											className={`sticky top-0 px-2 py-1 bg-blue4 ${mobileClass(header.column.id)} ${STAT_IDS.has(header.column.id) ? 'text-center' : 'text-left'}`}
										>
											<button type="button" onClick={header.column.getToggleSortingHandler()} className="font-bold uppercase">
												<table.FlexRender header={header} />
												{{ asc: ' ▲', desc: ' ▼' }[sorted] ?? null}
											</button>
										</th>
									);
								})}
							</tr>
						))}
					</thead>
					<tbody>
						{table.getRowModel().rows.map((row) => (
							<tr key={row.id} className="bg-blue4 text-whit1 cursor-pointer" onClick={() => handleClick(row.original)}>
								{row.getAllCells().map((cell) => (
									<td
										key={cell.id}
										className={`px-2 py-1 first:rounded-l last:rounded-r ${mobileClass(cell.column.id)} ${STAT_IDS.has(cell.column.id) ? 'text-center' : ''} ${cell.column.id === 'bst' ? 'font-bold' : ''} ${cell.column.id === 'types' ? 'max-sm:rounded-r' : ''}`}
									>
										<table.FlexRender cell={cell} />
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
			{ /* Contrôles de pagination */ }
			{hasSeveralPages && (
				<div className="flex items-center justify-center gap-4 my-2 text-xs">
					<button
						type="button"
						onClick={() => table.previousPage()}
						disabled={!canGoPrevious}
						className="underline cursor-pointer disabled:opacity-30 disabled:cursor-default"
					>
						{t("common.previous")}
					</button>

					<span className="tabular-nums">{currentPage} / {pageCount}</span>

					<button
						type="button"
						onClick={() => table.nextPage()}
						disabled={!canGoNext}
						className="underline cursor-pointer disabled:opacity-30 disabled:cursor-default"
					>
						{t("common.next")}
					</button>
				</div>
			)}
		</div>
	);
};

export default PokemonTable;
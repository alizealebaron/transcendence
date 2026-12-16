/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* index.jsx                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti        +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 17:15:04 by alebaron        #+#    #+#              */
/* Updated: 2026/12/07 10:04:25 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                                Import                               | */
/* +---------------------------------------------------------------------+ */

// Importation de trucs react
import React from 'react';
import ReactDOM from "react-dom/client";
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from "react-router";

// Fichiers annexes importants
import './index.css';
import './translations';

// Pages de l'application
import HomeView from './views/HomeView';
import ErrorView from './views/ErrorView';
import PrivacyView from './views/PrivacyPolice';
import DebugView from './views/DebugView';
import ProfilView from './views/ProfilView';
import LeaderboardView from './views/Leaderboard';
import FriendView from './views/FriendView';
import BattleView from './views/BattleView';
import SettingsView from './views/SettingsView';
import TeambuilderView from './views/Teambuilder';
import BuilderView from './views/BuilderView';
import TermsOfService from './views/TermsOfService';
import CreditsView from './views/CreditsView';

// Liaison avec l'API
import { QueryClient, QueryClientProvider, QueryCache, MutationCache } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

// Protection des routes
import ProtectedRoute from './components/ProtectedRoute';
import RootLayout from './components/RootLayout';

/* +---------------------------------------------------------------------+ */
/* |                                Routes                               | */
/* +---------------------------------------------------------------------+ */

// Définition des routes
// RootLayout enveloppe toutes les routes : c'est lui qui porte la connexion websocket de combat
// Le but c'est d'avoir la même connexion sur toutes les pages
const router = createBrowserRouter([{
	element: <RootLayout />,
	children: [

		// Route accessible pour tout le monde ! Yepee :D
		{ path: "/", element: <HomeView /> },
		{ path: "/privacypolicy", element: <PrivacyView /> },
		{ path: "/termsofservice", element: <TermsOfService /> },
		{ path: "/credits", element: <CreditsView /> },
		{ path: "/leaderboard", element: <LeaderboardView /> },
		// { path: "/debug", element: <DebugView /> },
		{ path: "/profile/*", element: <ProfilView /> },
		{ path: "/teambuilder", element: <TeambuilderView /> },
		{ path: "/builder/:teamId", element: <BuilderView /> },

		// Routes protégées : le parent n'a pas de path, il sert juste de garde
		{
			element: <ProtectedRoute />,
			children: [
				{ path: "/friends", element: <FriendView /> },
				{ path: "/battle", element: <BattleView /> },
				{ path: "/settings", element: <SettingsView /> },
			],
		},

		// Route par défaut pour les erreurs 404
		{ path: "*", element: <ErrorView /> },
	],
}]);

/* +---------------------------------------------------------------------+ */
/* |                     Création des trucs de l'API                     | */
/* +---------------------------------------------------------------------+ */

const handleGlobalError = (error) => {
	if (error.status === 401) {
		// Session expirée : TODO: Rediriger vers login ? 
		console.warn("Non authentifié");
	}
};

// Configuration un peu par défaut, peut-être à revoir ?
const queryClient = new QueryClient(
{
	// Cache d'erreurs pour les query et mutations
	queryCache: new QueryCache({ onError: handleGlobalError }),
	mutationCache: new MutationCache({ onError: handleGlobalError }),

	// Options par défaut
	defaultOptions: {
		queries: {
		staleTime: 30_000, // Données considérées fraîches 30 s (P'tet à changer ?)
		retry: (failureCount, error) =>
			// Inutile de réessayer une erreur client (400, 401, 404...), maximum 2 tentatives.
			!(error.status >= 400 && error.status < 500) && failureCount < 2,
		},
	},
});

/* +---------------------------------------------------------------------+ */
/* |                          Gestion des pages                          | */
/* +---------------------------------------------------------------------+ */

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={router} />
			<ReactQueryDevtools initialIsOpen={false} />
		</QueryClientProvider>
	</React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
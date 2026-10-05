/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* index.js                                          :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/01 17:15:04 by alebaron        #+#    #+#              */
/* Updated: 2026/10/03 09:17:00 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

/* +---------------------------------------------------------------------+ */
/* |                                Import                               | */
/* +---------------------------------------------------------------------+ */

import React from 'react';
import ReactDOM from "react-dom/client";
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import './translations';

import './index.css';
import HomeView from './views/HomeView';
import TestView from './views/TestView';
import ErrorView from './views/ErrorView';
import PrivacyView from './views/PrivacyPolice';


/* +---------------------------------------------------------------------+ */
/* |                                Routes                               | */
/* +---------------------------------------------------------------------+ */

// Définition des routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeView />,
  },
  {
    path: "/privacypolice",
    element: <PrivacyView />,
  },
  {
    path: "/test",
    element: <TestView />,
  },
  {
    path: "*", // Route pour gérer les pages 404 (introuvables)
    element: <ErrorView />,
  },
]);

/* +---------------------------------------------------------------------+ */
/* |                          Gestion des pages                          | */
/* +---------------------------------------------------------------------+ */

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

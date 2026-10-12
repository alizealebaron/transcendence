/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* DebugComponent.jsx                                :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/12 11:24:30 by alebaron        #+#    #+#              */
/* Updated: 2026/10/12 15:27:24 by alebaron        ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import React, { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";

const FetchName = () => 
{
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        const fetchData = async () => 
        {
            try {
                const responseData = await apiRequest("/health", {
                    signal: controller.signal,
                });
                setData(responseData);
            } catch (requestError) {
                if (requestError.name !== "AbortError") {
                    setError(requestError.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchData();
        return () => controller.abort();
    }, []);

    if (loading) return <div>Chargement...</div>;
    if (error) return <div>Erreur API : {error}</div>;

    return <pre>Data Fetch : {JSON.stringify(data, null, 2)}</pre>;
};

export default FetchName;
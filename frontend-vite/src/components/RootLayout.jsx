/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { Outlet } from "react-router";
import { BattleProvider } from "../hooks/battle/BattleProvider";
import { useSyncLanguage } from "../hooks/utils/useSyncLanguage";

/* +---------------------------------------------------------------------+ */
/* |                              Component                              | */
/* +---------------------------------------------------------------------+ */

// Layout racine : tout ce qui doit vivre sur TOUTES les pages (et donc survivre à la navigation) se met ici.
export default function RootLayout()
{
	// Adaptation du language selon celui de l'utilisateur
	useSyncLanguage();

	return (
		<BattleProvider>
			<Outlet />
		</BattleProvider>
	);
}

/* +---------------------------------------------------------------------+ */
/* |                            Importations                             | */
/* +---------------------------------------------------------------------+ */

import { Outlet } from "react-router";
import { BattleProvider } from "../hooks/battle/BattleProvider";

/* +---------------------------------------------------------------------+ */
/* |                              Component                              | */
/* +---------------------------------------------------------------------+ */

// Layout racine : tout ce qui doit vivre sur TOUTES les pages (et donc survivre à la navigation) se met ici.
export default function RootLayout()
{
	return (
		<BattleProvider>
			<Outlet />
		</BattleProvider>
	);
}

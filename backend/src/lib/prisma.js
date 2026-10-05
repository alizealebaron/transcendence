/* *********************************************************************** */
/*                                                                         */
/*                                                     :::      ::::::::   */
/* prisma.js                                         :+:      :+:    :+:   */
/*                                                 +:+ +:+         +:+     */
/* By: alebaron, rruiz, tcolson, ancourti, ema   +#+  +:+       +#+        */
/*                                             +#+#+#+#+#+   +#+           */
/* Created: 2026/10/05 09:30:53 by rruiz           #+#    #+#              */
/* Updated: 2026/10/05 15:06:26 by rruiz           ###   ########.fr       */
/*                                                                         */
/* *********************************************************************** */

import config from "../config.js"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"
import { PrismaClient } from "../../ORM/generated/prisma/index.js"

// Creates and returns an instance of prisma client connected to MariaDB.
export function createPrismaClient() {
    const adapter = new PrismaMariaDb(config.db)

    return new PrismaClient({adapter})
}

// Main prisma instance.
const prisma = createPrismaClient()

// Cleanly closes the database connection.
export async function disconnectPrisma() {
    await prisma.$disconnect()
}

export { prisma }
export default prisma

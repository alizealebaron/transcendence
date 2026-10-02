// Ce fichier ne doit PAS importer le client genere : le CLI `prisma` charge la
// config pour executer `generate` lui-meme. Si la config depend du client,
// generate echoue tant que generated/ n'existe pas (oeuf et poule).
// L'instanciation du client reste cote application (voir test.js).
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  // Chemins relatifs resolus depuis ce fichier, donc depuis ORM/.
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  // Le bloc `datasource` du schema ne declare pas d'`url` : elle vient d'ici
  // pour les commandes CLI (migrate, db push, studio).
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});

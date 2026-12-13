import { defineConfig } from "prisma/config";

// En production/dev, DATABASE_URL vient de l'environnement ou de .env.local (non versionné).
// Le fallback ci-dessous est un placeholder sans aucun secret, solely pour permettre
// `prisma generate` / le build en CI où aucune base n'est disponible.
const PLACEHOLDER_URL =
  "postgresql://user:password@localhost:5432/pyrostars?schema=public";

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL ?? PLACEHOLDER_URL,
  },
});

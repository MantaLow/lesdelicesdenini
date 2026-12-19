import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique : `next build` génère le dossier `out/`,
  // servi tel quel par Cloudflare Workers Static Assets (voir wrangler.jsonc).
  output: "export",

  // `cacheComponents` et `partialPrefetching` ne sont pas compatibles avec l'export statique.

  images: {
    // Pas d'optimisation à la volée en export statique :
    // les images sont converties au build par scripts/optimiser-images.mjs.
    unoptimized: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

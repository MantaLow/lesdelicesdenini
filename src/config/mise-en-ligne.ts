/**
 * Mise en ligne du site.
 *
 * Tant que `SITE_OUVERT` vaut `false`, la production (branche `main`, lesdelicesdenini.fr)
 * affiche la page d'attente « Bientôt en ligne ». Les adresses d'aperçu Cloudflare
 * (autres branches) et le développement local affichent le site complet, pour que Nini
 * puisse le valider.
 *
 * Pour ouvrir le site au public (étape 8 du plan d'action) : passer `SITE_OUVERT` à `true`
 * (et retirer `robots: noindex` dans `src/app/layout.tsx`).
 */
export const SITE_OUVERT = false;

/**
 * Branche en cours de build, injectée par Cloudflare Workers Builds
 * (`WORKERS_CI_BRANCH`). Absente en local.
 */
const brancheBuild = process.env.WORKERS_CI_BRANCH;

/** `true` quand ce build doit produire la page d'attente. */
export const modeAttente = !SITE_OUVERT && brancheBuild === "main";

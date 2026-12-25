/**
 * Mise en ligne du site.
 *
 * Tant que `SITE_OUVERT` vaut `false`, la production (branche `main`, lesdelicesdenini.fr)
 * affiche la page d'attente « Bientôt en ligne ». Les adresses d'aperçu Cloudflare
 * (autres branches) et le développement local affichent le site complet, pour que Nini
 * puisse le valider.
 *
 * Site ouvert au public le 25/12/2026 (décision de Lucas), SANS indexation Google :
 * `robots: noindex` est volontairement conservé dans `src/app/layout.tsx` tant que les
 * contenus de Nini ne sont pas complets. Pour revenir à la page d'attente : remettre `false`.
 */
export const SITE_OUVERT = true;

/**
 * Branche en cours de build, injectée par Cloudflare Workers Builds
 * (`WORKERS_CI_BRANCH`). Absente en local.
 */
const brancheBuild = process.env.WORKERS_CI_BRANCH;

/** `true` quand ce build doit produire la page d'attente. */
export const modeAttente = !SITE_OUVERT && brancheBuild === "main";

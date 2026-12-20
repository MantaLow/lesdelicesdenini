# CLAUDE.md – Site Les Délices de Nini

Contexte permanent pour Claude Code. À lire avant toute intervention sur ce dépôt.

## Le projet en bref

Site vitrine **exclusivement informatif** pour **Les Délices de Nini**, pâtisserie-chocolaterie artisanale.
Domaine : `lesdelicesdenini.fr` (OVH → DNS Cloudflare). Mainteneur : Lucas Thimonier.

Attention au nom : c'est **Nini**, pas « Mimi » (coquille d'un ancien flyer et de certains titres).

Documents de référence (sources de vérité) :
- `docs/cahier-des-charges.md` : exigences fonctionnelles, direction artistique, palette, structure des pages, architecture.
- `docs/plan-action.md` : avancement par phase. **Le mettre à jour** (✅ / ⏳ / ⬜) à la fin de chaque tâche significative.

## Règles impératives (ne jamais enfreindre)

- Aucune commande en ligne, aucun panier, aucun paiement, aucun compte client, aucune réservation.
- **Aucun formulaire de contact.** Les commandes se font **uniquement par téléphone** : le site l'indique clairement et guide vers un appel (liens `tel:`).
- **Ne jamais inventer** d'informations sur l'entreprise (histoire, produits, tarifs, allergènes, infos légales, SIRET, adresse…). Utiliser des contenus provisoires clairement marqués (`[À COMPLÉTER]`) et faciles à remplacer.
- Aucun cookie non essentiel : pas d'intégration Google Maps (carte statique + lien itinéraire), mesure d'audience uniquement via Cloudflare Web Analytics (sans cookies).
- Aucune fonctionnalité serveur : pas d'API, pas de base de données.

## Stack technique

- Next.js en **export statique** (`output: 'export'`, sortie dans `out/`), React, TypeScript, Tailwind CSS, Lucide Icons, animations légères (CSS ou Framer Motion).
- Images optimisées **au build** (WebP, tailles multiples) : l'optimisation à la volée de Next.js n'existe pas en export statique. Sources dans le dépôt ≈ 2000 px de large maximum.
- Contenus centralisés dans des fichiers de données typés (produits, catégories, tarifs, allergènes, disponibilités, annonces, contact) pour une modification simple, et une future intégration d'un CMS Git (Decap CMS ou TinaCMS).
- Hébergement : **Cloudflare Workers – Static Assets** (pas Cloudflare Pages), service du dossier `out/` sans script Worker.
- Déploiement : push sur `main` = production ; autres branches = URL de prévisualisation pour validation par Nini.
- Tant que `SITE_OUVERT` vaut `false` (`src/config/mise-en-ligne.ts`), le build de `main` (variable `WORKERS_CI_BRANCH` de Workers Builds) produit la page d'attente « Bientôt en ligne » ; les autres branches et le local produisent le site complet. Ne pas passer `SITE_OUVERT` à `true` sans accord de Lucas.
- Aperçu permanent : la branche `apercu` est réalignée sur `main` à chaque fusion (workflow `apercu.yml`) ; ne jamais committer directement dessus.

## Arborescence

- `src/app/` : pages (App Router). Pas de route dynamique sans `generateStaticParams`, pas de Server Action, de cookies, de redirections ni de headers Next (incompatibles avec l'export statique).
- `src/components/` : composants réutilisables.
- `src/types/contenu.ts` : schéma des contenus ; `src/data/` : contenus (une valeur `null` = pas encore fournie, ne pas la remplir au hasard) ; `src/lib/contenu.ts` : accès aux données.
- `images/sources/` : photos originales ; `scripts/optimiser-images.mjs` les convertit en WebP au build (`public/images/generees/` et `src/generated/` sont générés, non versionnés). Afficher une image avec `<ImageOptimisee>`, pas `next/image`.
- Polices auto-hébergées via `@fontsource` (aucune requête vers Google Fonts).
- `wrangler.jsonc` : configuration Cloudflare ; `docs/deploiement.md` : procédure.
- Next.js 16 : avant d'utiliser une API Next, vérifier la doc dans `node_modules/next/dist/docs/` (voir `AGENTS.md`).

## Direction artistique (résumé)

Univers doux, artisanal, gourmand, légèrement premium. Fonds clairs (blanc crème), formes arrondies, ombres légères, taches aquarelle et feuillage avec parcimonie. Rien qui ressemble à un site marchand ou à un template générique.

- Accent : corail `#DF8178` (bouton « Appeler », manuscrit, survols).
- Texte courant : brun chocolat `#49332D` ou anthracite `#404040` (jamais corail ni pastel sur fond clair).
- Vert principal : **turquoise `#92C9CA`** (décidé le 20/12/2026). Brique `#B5534A` pour le texte manuscrit et les petits textes « corail ».
- Typos (décidées le 20/12/2026) : titres **Fraunces**, textes **Nunito Sans**, manuscrite **Caveat** avec parcimonie.
- Mise en page « carnet artisanal » : pointillés, cartes à bord brun avec ombre décalée (`shadow-carnet`), photos en vignettes rondes bordées de blanc.
- Palette complète et détails : `docs/cahier-des-charges.md`.

Éléments communs : téléphone cliquable dans l'en-tête et le pied de page, bouton « Appeler » fixe en corail sur mobile, bandeau d'annonce activable.

## Façon de travailler

- Langue : français pour le contenu, les commits et les échanges.
- Travailler sur une branche par fonctionnalité, ouvrir une pull request vers `main` ; ne pas pousser directement sur `main` sans accord de Lucas.
- Avant de proposer une PR : `npm run build` doit passer (export statique sans erreur) et le lint doit être propre.
- Accessibilité : contrastes vérifiés (WCAG AA), textes alternatifs, navigation clavier.
- Ne jamais committer de secrets (tokens Cloudflare, identifiants) : utiliser les secrets GitHub.
- Décisions en attente (ne pas trancher seul) : voir le tableau « Décisions » de `docs/plan-action.md`.

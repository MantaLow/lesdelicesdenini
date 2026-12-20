# Plan d'action – Site Les Délices de Nini

Dernière mise à jour : 19/12/2026

Légende : ✅ fait · ⏳ en cours · ⬜ à faire · 👤 à fournir par Nini

> Les détails de configuration e-mail/DNS (identifiants, enregistrements exacts) restent dans le document d'accès, hors dépôt.

---

## Phase 0 – Infrastructure

**Nom de domaine (OVH)**
- ✅ Commande de `lesdelicesdenini.fr` (5 ans, DNSSEC + Zimbra Starter inclus)
- ✅ Validation du domaine par OVH / AFNIC (19/12/2026)
- ⬜ Vérifier que Nini (ou son entreprise) est bien titulaire du domaine
- ⬜ Activer le renouvellement automatique

**Comptes**
- ✅ Compte Cloudflare créé (⬜ vérifier la double authentification et les codes de secours)
- ✅ Dépôt `MantaLow/lesdelicesdenini` créé avec le contexte (`CLAUDE.md`, `docs/`), double authentification active (19/12/2026)
- ✅ Application GitHub de Claude installée ; règle de protection de `main` (pull request obligatoire, ni suppression ni force push)
- ⏳ Passage du dépôt en public (nécessaire pour que la protection de `main` soit appliquée en offre gratuite)
- ⬜ Plus tard : transférer le dépôt vers une organisation au nom de Nini
- ⬜ Ouvrir un document d'accès (identifiants, propriétaires, procédure de récupération)

**E-mail (Zimbra OVH)**
- ✅ Boîte `contact@lesdelicesdenini.fr` opérationnelle (MX, SPF, DKIM, DMARC `p=none`, mail-tester 10/10)
- ⏳ Configurer la boîte sur les appareils Apple de Nini
- ⬜ Vers mi-janvier 2027 : lire les rapports DMARC et passer en `p=quarantine` si tout est en PASS

**Bascule DNS vers Cloudflare (lancée le 19/12/2026)**
- ✅ Domaine ajouté dans Cloudflare (plan Free), zone importée et contrôlée
- ✅ DNSSEC désactivé chez OVH, serveurs de noms remplacés par ceux de Cloudflare
- ⏳ Attendre le statut « Actif » dans Cloudflare
- ⬜ Vérifier la cible du CNAME `ovhmo-selector-2._domainkey` (5145315)
- ⬜ Réactiver DNSSEC côté Cloudflare puis publier le DS chez OVH
- ⬜ Après la bascule : diagnostic Zimbra au vert + nouveaux tests d'envoi
- ⬜ Réglages zone : SSL/TLS Full (strict), Always Use HTTPS, TLS 1.2 minimum ; HSTS après mise en ligne

## Phase 1 – Collecte des contenus (en parallèle des phases techniques)

Bloquant pour la suite : le logo, les photos et les informations légales.

- 👤 Logo : fichier source, ou PNG transparent ≥ 2000 px, éléments séparés et nom de la police
- 👤 Photos des créations (chocolats, confiseries, pots, vanille, pâtisseries)
  - ⏳ 24 photos reprises des stories Instagram (chocolats et pâtisseries) dans `images/sources/galerie/`, référencées dans `src/data/galerie.ts` ; manquent confiseries, pots et vanille, et des photos d'origine en meilleure qualité si possible
- 👤 Liste des produits : noms, descriptions, conditionnements, tarifs, allergènes, saisonnalité
- 👤 Pâtisseries réellement proposées (sinon section masquée)
- 👤 Textes « Notre histoire » : parcours, passion, méthodes, valeurs
- 👤 Coordonnées : téléphone, créneaux d'appel, adresse ou zone de retrait, horaires
- 👤 Liens Instagram et Facebook
- 👤 Informations légales : statut juridique, SIRET, adresse officielle, responsable de publication

## Phase 2 – Fondations techniques

- ✅ Initialiser le projet Next.js 16 + TypeScript + Tailwind CSS 4 en export statique
- ✅ Définir l'arborescence (pages, composants, données, images)
- ✅ Créer les fichiers de données et leur schéma (`src/types/contenu.ts`, `src/data/`) — contenus réels à fournir (phase 1)
- ✅ Mettre en place l'optimisation des images au build (`scripts/optimiser-images.mjs` : WebP 480/960/1440/2000 px)
- ✅ Configurer Cloudflare Workers Static Assets (`wrangler.jsonc`)
- ⬜ Brancher Workers Builds sur GitHub dans le tableau de bord Cloudflare (voir `docs/deploiement.md`)
- ⏳ Page d'attente « Bientôt en ligne » développée (non indexée) ; reste à la mettre en ligne sur le domaine

## Phase 3 – Design system

- ⬜ Préparer les déclinaisons du logo : horizontal (en-tête), favicon (batteur seul), rond (pied de page, partage)
- ⬜ Définir les couleurs (tokens Tailwind) et vérifier les contrastes
- ⬜ Trancher : vert principal turquoise `#92C9CA` ou sauge `#8DB8A6`
- ⬜ Choisir les typographies (titres, textes, manuscrite proche du logo)
- ⬜ Créer les éléments décoratifs : taches aquarelle, séparateurs feuillage
- ⬜ Développer les composants : en-tête, menu mobile, pied de page, bouton « Appeler » fixe, bandeau d'annonce, carte produit, en-tête de section, grille tarifaire, galerie avec agrandissement

## Phase 4 – Page d'accueil

- ⬜ Développer la page d'accueil avec des contenus provisoires
- ⬜ Partager l'URL de prévisualisation avec Nini
- ⬜ Intégrer ses retours, puis valider la direction visuelle avant les autres pages

## Phase 5 – Autres pages

- ⬜ Nos créations (catalogue par catégorie)
- ⬜ Tarifs
- ⬜ Galerie (mosaïque, filtres, agrandissement)
- ⬜ Notre histoire
- ⬜ Contact (téléphone, e-mail, carte statique, réseaux)
- ⬜ Mentions légales
- ⬜ Politique de confidentialité
- ⬜ Page 404

## Phase 6 – Référencement et conformité

- ⬜ Titres et descriptions SEO par page
- ⬜ Balises Open Graph (image de partage : logo rond)
- ⬜ Données structurées « commerce local » (schema.org)
- ⬜ Sitemap XML et robots.txt
- ⬜ Textes alternatifs des photos
- ⬜ Activer Cloudflare Web Analytics (sans cookies)

## Phase 7 – Recette

- ⬜ Tests responsive : smartphone, tablette, ordinateur
- ⬜ Tests navigateurs : Chrome, Safari (iPhone), Firefox, Edge
- ⬜ Audit Lighthouse : performance, accessibilité, SEO
- ⬜ Test des liens `tel:` sur mobile
- ⬜ Relecture complète des contenus et des tarifs par Nini
- ⬜ Vérification qu'aucun cookie non essentiel n'est déposé

## Phase 8 – Mise en ligne et passation

- ⬜ Remplacer la page d'attente par le site
- ⬜ Déclarer le site dans Google Search Console et envoyer le sitemap
- ⬜ Créer ou mettre à jour la fiche Google Business Profile avec le lien du site
- ⬜ Ajouter le lien du site sur Instagram et Facebook
- ⬜ Remettre à Nini le document d'accès
- ⬜ Rédiger une fiche simple « Comment demander une modification » (prix, annonce, produit)

## Phase 9 – Évolutions possibles (après mise en ligne)

- ⬜ CMS Git (Decap CMS ou TinaCMS) pour l'autonomie de Nini
- ⬜ Catalogues saisonniers (Noël, Pâques)
- ⬜ Nouvelles photos au fil des saisons

---

## Chemin critique

1. Validation du domaine (fait) → bascule DNS (en attente d'activation) → page d'attente en ligne.
2. **Logo exploitable** → design system → page d'accueil.
3. **Photos** → page d'accueil définitive, Créations, Galerie.
4. **Informations légales** → mentions légales → mise en ligne.

Les phases 2 à 4 peuvent avancer avec des contenus provisoires pendant que Nini rassemble les éléments de la phase 1.

## Décisions en attente

- Vert principal : turquoise du logo ou vert sauge.
- Typographie manuscrite : police d'origine du logo, si on la retrouve.
- Pâtisseries : section affichée ou masquée.

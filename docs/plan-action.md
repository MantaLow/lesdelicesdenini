# Plan d'action – Site Les Délices de Nini

Dernière mise à jour : 25/12/2026

Légende : ✅ fait · ⏳ en cours · ⬜ à faire · 👤 à fournir ou valider par Nini

> Copie de travail du plan tenu dans le projet Claude « Site web les délices de Nini ».
> Les détails de configuration e-mail/DNS et les identifiants restent dans le document d'accès, hors dépôt.

---

## État actuel

- **Production** (https://lesdelicesdenini.fr) : **site complet ouvert le 25/12/2026** (`SITE_OUVERT = true`), mais **non indexé par Google** (`robots: noindex` conservé) tant que les contenus de Nini ne sont pas complets. Adresse de l'éditrice masquée dans les mentions légales en attendant l'accord de Nini.
- **Aperçu permanent** (à partager avec Nini) : https://apercu-lesdelicesdenini.thimonierlucas69.workers.dev — branche `apercu`, réalignée sur `main` après chaque fusion (`.github/workflows/apercu.yml`).
- **Construit :** style du site, les 5 pages du lot 1 (Bienvenue, Nos créations, Chocolats, Pâtisseries, Contact), mentions légales, confidentialité, 404, favicon.
- **Prochaine étape :** contenus de Nini (produits, textes, réseaux), puis référencement et vérifications.

---

## Étape 1 – Infrastructure ✅

- ✅ Domaine (OVH), DNS / HTTPS / hébergement Cloudflare, e-mail `contact@lesdelicesdenini.fr`
- ✅ Next.js en export statique, Workers Builds, contrôles GitHub
- ✅ Interrupteur `SITE_OUVERT` (PR #12) et aperçu permanent (PR #13)
- ✅ Page d'attente : bouton « Commander par téléphone » retiré, seul l'e-mail reste affiché (21/12/2026)
- ⬜ Titularité du domaine et renouvellement automatique
- ⬜ Double authentification Cloudflare et codes de secours
- ⏳ Boîte mail sur les appareils de Nini
- ⬜ Document d'accès (hors dépôt)
- ⬜ Vérifier les enregistrements mail dans Cloudflare
- ⬜ Sort de l'URL `workers.dev` de production (l'aperçu doit rester actif)

## Étape 2 – Contenus de Nini 👤

Reçus : ✅ logo (781 px, détouré) · ✅ 24 photos (PR #8) · ✅ informations légales · ✅ téléphone · ✅ e-mail

À demander, par priorité :
1. 👤 Produits chocolats et pâtisseries (nom, description, conditionnements, prix indicatifs, allergènes, saison)
2. 👤 Présentation de Nini (2-3 phrases) → `src/data/accueil.ts`
3. 👤 Description des catégories Chocolats et Pâtisseries → `src/data/categories.ts`
4. 👤 Liens Instagram et Facebook → `src/data/contact.ts`
5. 👤 Créneaux d'appel ; horaires et lieu de retrait seulement si elle le souhaite
6. 👤 Logo en meilleure qualité (fichier d'origine ou PNG transparent ≥ 2000 px)
7. 👤 Textes « Notre histoire » (plus tard)

À faire valider :
- 👤 Accroches manuscrites et légendes de l'accueil
- 👤 « Ni vendues ni transmises à des tiers » (confidentialité) ; « l'aspect peut varier » (mentions légales)
- 👤 SIREN à vérifier sur l'annuaire des entreprises ; accord pour la publication de l'adresse

## Étape 3 – Style du site ✅

Retenu le 20/12/2026 : couleurs « Aquarelle douce » (turquoise `#92C9CA`), mise en page « carnet artisanal » avec vignettes rondes, polices Fraunces / Nunito Sans / Caveat. Tokens : `src/app/globals.css`.

- ✅ En-tête, menu mobile, pied de page, bouton « Appeler » fixe, bandeau d'annonce, gabarit `PageTexte`
- ✅ Favicon et icône Apple (batteur du logo)
- ✅ Carte produit, en-tête de page, galerie de réalisations, encart « Commander »
- ✅ Page 404 aux couleurs du site

## Étape 4 – Lot 1 : 5 premières pages ✅ (contenus provisoires)

```
/                        Bienvenue          ✅ (PR #10, #11)
/creations               Nos créations      ✅ (PR #17)
/creations/chocolats     Chocolats          ✅ (PR #17)
/creations/patisseries   Pâtisseries        ✅ (PR #17)
/contact                 Contact            ✅ (PR #17)
```

- ✅ Bienvenue : vignettes rondes, présentation (double vignette), cartes catégories, « Quelques douceurs », encart téléphone. Contenus provisoires : présentation, descriptions des catégories
- ✅ Nos créations : deux grandes cartes illustrées
- ✅ Chocolats : « La carte » (5 produits du cahier des charges, fiches provisoires : description, formats et prix, allergènes) + « Quelques réalisations » (8 photos)
- ✅ Pâtisseries : « La carte » en attente de la liste de Nini + « Quelques réalisations » (16 photos)
- ✅ Contact : téléphone mis en avant, créneaux (à compléter), e-mail, réseaux (à compléter) ; ni adresse ni formulaire
- Les photos ne sont rattachées à aucun produit précis (pas d'invention) : à faire quand Nini indiquera quelle photo correspond à quel produit

## Étape 5 – Pages obligatoires ✅

- ✅ Mentions légales (PR #13, #15) — données dans `src/data/mentions-legales.ts`
- ✅ Politique de confidentialité (PR #13, #14)

## Étape 6 – Référencement ⬜

- ⬜ Titres/descriptions par page, Open Graph, données structurées « commerce local », sitemap, robots.txt
- ⬜ Cloudflare Web Analytics (et mise à jour de la page Confidentialité)

## Étape 7 – Vérifications ⬜

- ⬜ Responsive, navigateurs, Lighthouse, liens `tel:`, aucun « [À COMPLÉTER] », relecture par Nini

## Étape 8 – Ouverture ⏳

- ✅ `SITE_OUVERT = true` : site ouvert au public le 25/12/2026 (décision de Lucas)
- ⬜ Retrait de `robots: noindex` (indexation Google) quand plus aucun « [À COMPLÉTER] » — **décision de Lucas**
- 👤 Adresse de l'éditrice (mentions légales, obligatoire) : accord de Nini pour son adresse personnelle ou adresse de domiciliation
- ⬜ Search Console, Google Business Profile, liens sur les réseaux
- ⬜ HSTS ; DMARC en `p=quarantine` à partir de mi-janvier 2027

## Étape 9 – Agrandissements ⬜

- ⬜ Autres catégories, Notre histoire, Galerie, Tarifs, finitions visuelles, catalogues saisonniers

## Étape 10 – Autonomie de Nini ⬜

- ⬜ Document d'accès, fiche « Comment demander une modification », éventuel CMS, transfert du dépôt

---

## Prochaines actions

1. Message récapitulatif à Nini (étape 2) avec le lien d'aperçu
2. Intégration des contenus de Nini (produits, présentation, descriptions, réseaux, créneaux)
3. Référencement (étape 6)
4. Vérifications, puis ouverture

## Décisions

| Décision | État |
|---|---|
| Vert principal | ✅ Turquoise |
| Polices | ✅ Fraunces / Nunito Sans / Caveat |
| Mise en page | ✅ Carnet artisanal + vignettes rondes |
| Production avant ouverture | ✅ Page d'attente via `SITE_OUVERT` |
| Zone de retrait | ✅ Retirée ; à réintroduire seulement sur demande |
| Page Pâtisseries | Affichée ; à masquer si Nini n'en propose pas |
| Autres catégories | Pages séparées ou regroupées (étape 9) |
| Tarifs | Page dédiée ou prix sur les fiches (étape 9) |
| URL `workers.dev` de production | Garder ou désactiver |
| Date d'ouverture | À fixer |

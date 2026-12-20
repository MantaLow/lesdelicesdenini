# Plan d'action – Site Les Délices de Nini

Dernière mise à jour : 20/12/2026

Légende : ✅ fait · ⏳ en cours · ⬜ à faire · 👤 à fournir par Nini

> Copie de travail du plan tenu dans le projet Claude « Site web les délices de Nini ».
> Les détails de configuration e-mail/DNS (identifiants, enregistrements exacts) restent dans le document d'accès, hors dépôt.

---

## La logique du plan

1. **Infrastructure** (domaine, hébergement, e-mail) → fait.
2. **Contenus de Nini** (photos, textes, logo) → à récupérer, en parallèle.
3. **Style du site** (couleurs, polices, éléments communs) → avant les pages.
4. **Lot 1 : 5 premières pages** → montrées à Nini via l'URL d'aperçu, puis corrigées.
5. **Pages obligatoires** (mentions légales, confidentialité) → condition de l'ouverture.
6. **Ouverture** d'une première version, petite mais propre.
7. **Agrandissements** (Tarifs, Galerie, Notre histoire…) → après l'ouverture.

---

## Étape 1 – Infrastructure ✅ (presque terminée)

- ✅ Domaine `lesdelicesdenini.fr` (OVH), DNS et hébergement Cloudflare, e-mail `contact@lesdelicesdenini.fr`
- ✅ Next.js en export statique, déploiement Workers Builds, page d'attente en ligne (PR #2)
- ⬜ Vérifier la titularité du domaine et activer le renouvellement automatique
- ⬜ Double authentification Cloudflare et codes de secours
- ⏳ Configurer la boîte mail sur les appareils de Nini
- ⬜ Document d'accès (hors dépôt, qui est public)
- ⬜ Vérifier les enregistrements mail dans Cloudflare
- ⬜ Décider du sort de l'URL `workers.dev` de production

## Étape 2 – Contenus de Nini 👤

1. 👤 Logo : fichier d'origine ou PNG transparent ≥ 2000 px
2. 👤 Coordonnées : téléphone, créneaux d'appel, zone de retrait, horaires, Instagram, Facebook
3. 👤 Informations légales : statut, SIRET, adresse officielle, responsable de publication
4. 👤 Produits chocolats et pâtisseries : noms, descriptions, conditionnements, prix, allergènes, saisons
5. 👤 Photos des créations
6. 👤 Textes « Notre histoire »

## Étape 3 – Style du site ⏳

**Style retenu le 20/12/2026** (parmi 5 propositions) :
- **Couleurs** (proposition 1 « Aquarelle douce ») : crème `#FAF7F2`, turquoise `#92C9CA` (vert principal), vert d'eau `#DCEBE3`, corail `#DF8178` (boutons, texte `#3A2824` dessus), rose clair `#F2E0E2`, brun chocolat `#49332D` (texte), brique `#B5534A` (manuscrit, petits textes corail)
- **Mise en page** (proposition 5 « Carnet artisanal ») : pointillés, cartes à bord brun avec ombre décalée, encadrés en pointillés ; photos en **vignettes rondes** (proposition 1)
- **Polices** (proposition 5) : Fraunces (titres), Nunito Sans (textes), Caveat (manuscrit)

- ✅ Vert principal : turquoise
- ✅ Polices : Fraunces, Nunito Sans, Caveat (auto-hébergées via `@fontsource`)
- ✅ Tokens dans `src/app/globals.css`
- ⏳ Logo provisoire : logo actuel détouré (`images/sources/logo/logo-rond.png`) ; favicon ⬜
- ✅ En-tête, menu mobile, pied de page, bouton « Appeler » fixe sur mobile, bandeau d'annonce
- ⬜ Carte produit, titre de section
- ⬜ Harmoniser la page 404

## Étape 4 – Lot 1 : 5 premières pages ⏳

```
/                        Bienvenue (accueil)
/creations               Nos créations : 2 cartes → Chocolats / Pâtisseries
/creations/chocolats     Chocolats
/creations/patisseries   Pâtisseries
/contact                 Contact
```

Menu : **Accueil · Nos créations · Contact**

- ⏳ **Bienvenue** : codée sur `lot-1-pages` (vignettes rondes, présentation, cartes catégories, « Quelques douceurs », encart « Un petit coup de fil… »). Contenus de `src/data/accueil.ts`.
- ⬜ **Nos créations** : deux cartes illustrées
- ⬜ **Chocolats** : produits (photo, nom, description, conditionnements, prix indicatif, allergènes, disponibilité)
- ⬜ **Pâtisseries** : même modèle
- ⬜ **Contact** : téléphone, créneaux, e-mail, zone de retrait, horaires, réseaux, carte statique. Aucun formulaire.
- ✅ Docs du dépôt alignées sur ce plan

Méthode : branche par fonctionnalité → URL d'aperçu Cloudflare → fusion dans `main`. Adresse d'aperçu permanente à partager avec Nini : https://apercu-lesdelicesdenini.thimonierlucas69.workers.dev (branche `apercu`, réalignée sur `main` à chaque fusion par `.github/workflows/apercu.yml`). Tant que `SITE_OUVERT` vaut `false` (`src/config/mise-en-ligne.ts`), la production affiche la page d'attente ; le site complet reste visible sur les URL d'aperçu (branches autres que `main`).

## Étape 5 – Pages obligatoires ⏳

- ⏳ Mentions légales (`/mentions-legales`) : page créée, hébergeur Cloudflare renseigné ; 👤 identité, adresse, téléphone, immatriculation (RNE/RCS), TVA éventuelle, directeur de la publication à saisir dans `src/data/mentions-legales.ts`
- ⏳ Politique de confidentialité (`/confidentialite`) : page créée (aucun formulaire, aucun cookie, données techniques Cloudflare, droits RGPD) ; 👤 durée de conservation des échanges e-mail/téléphone à préciser
- ✅ Liens dans le pied de page (`/mentions-legales`, `/confidentialite`)

## Étape 6 – Référencement ⬜

- ⬜ Titres et descriptions par page, Open Graph, données structurées « commerce local »
- ⬜ Sitemap, robots.txt, textes alternatifs
- ⬜ Cloudflare Web Analytics (sans cookies)

## Étape 7 – Vérifications avant ouverture ⬜

- ⬜ Responsive, navigateurs (Chrome, Safari iPhone, Firefox, Edge), Lighthouse
- ⬜ Liens `tel:` sur mobile, aucun cookie, relecture par Nini

## Étape 8 – Ouverture ⬜

- ⬜ Ouvrir le site : `SITE_OUVERT = true` dans `src/config/mise-en-ligne.ts` et retirer `robots: noindex` dans `layout.tsx`
- ⬜ Google Search Console, Google Business Profile, liens sur les réseaux
- ⬜ HSTS après vérification ; DMARC en `p=quarantine` à partir de mi-janvier 2027

## Étape 9 – Agrandissements ⬜

- ⬜ Autres catégories (pâtes à tartiner, confiseries, saisonnier, vanille)
- ⬜ Notre histoire, Galerie, Tarifs (page dédiée ou prix sur les fiches)
- ⬜ Finitions visuelles, catalogues saisonniers

## Étape 10 – Autonomie de Nini ⬜

- ⬜ Document d'accès, fiche « Comment demander une modification »
- ⬜ Éventuellement CMS Git (Decap ou TinaCMS)
- ⬜ Transfert du dépôt vers une organisation au nom de Nini

---

## Décisions

| Décision | État |
|---|---|
| Vert principal | ✅ Turquoise (20/12/2026) |
| Polices | ✅ Fraunces / Nunito Sans / Caveat (20/12/2026) |
| Page Pâtisseries | Affichée dans le lot 1 ; à masquer si Nini n'en propose pas |
| Autres catégories | Pages séparées ou regroupées (étape 9) |
| Tarifs | Page dédiée ou prix sur les fiches (étape 9) |
| URL `workers.dev` | Garder ou désactiver |

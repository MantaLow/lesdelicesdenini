# Projet de création de site web – Les Délices de Nini

## 1. Présentation du projet

Créer un site internet vitrine moderne, élégant et responsive pour **Les Délices de Nini**, une entreprise artisanale spécialisée dans la pâtisserie et la chocolaterie.

Le site doit transmettre une image chaleureuse, gourmande, raffinée et authentique, en mettant en avant le savoir-faire artisanal et la qualité des créations.

Le site doit être exclusivement informatif.

**Restrictions fonctionnelles impératives :**
- Aucun système de commande en ligne.
- Aucun panier d'achat.
- Aucun moyen de paiement.
- Aucun compte client.
- Aucun processus de réservation ou de transaction commerciale.
- Aucun formulaire de contact.

**Les commandes se font exclusivement par téléphone.** Le site doit l'indiquer clairement et guider le visiteur vers un appel.

Le site doit permettre aux visiteurs de découvrir les créations, de consulter les tarifs à titre informatif et d'appeler directement l'entreprise pour commander.

## 2. Direction artistique

Références :
- **Le logo officiel** (`logo_final.pdf`) : référence principale pour les couleurs et l'identité.
- **Le flyer** : référence d'ambiance uniquement. Son contenu (produits, tarifs, dates) n'est pas une source de données pour le site à ce stade.

Moderniser cette identité pour un environnement web professionnel. L'univers graphique doit être doux, artisanal, gourmand et légèrement premium.

### Logo

Logo rond : lettrage manuscrit corail « Les délices de nini » en arc, batteur turquoise à l'aquarelle, couronne de feuillage vert d'eau avec fleurs pêche et turquoise, mention « Pâtisserie Chocolats » en gris anthracite.

**État du fichier actuel :** image JPEG de 781 × 777 px sur fond blanc, intégrée dans un PDF. Non vectoriel, sans transparence. Inutilisable tel quel sur le fond crème du site et insuffisant en grande taille.

**À obtenir auprès du créateur du logo :**
1. Le fichier source (Canva, Illustrator, Procreate…).
2. À défaut, un PNG sur fond transparent d'au moins 2000 px.
3. Idéalement, les éléments séparés (batteur, feuillage) et le nom de la police du lettrage.

Solution de repli : détourage du JPEG actuel (qualité moindre).

**Déclinaisons à produire pour le site :**
- Version horizontale pour l'en-tête (batteur à gauche, nom à droite), le logo rond étant illisible à environ 60 px de haut.
- Favicon et icônes d'application : batteur seul.
- Logo rond complet : pied de page, image de partage (Open Graph).

### Éléments du flyer à conserver (en les modernisant)

- Les taches aquarelle en fond, utilisées avec légèreté sur quelques sections.
- Les branches de feuillage, en séparateurs ou ornements de titres.
- L'alternance de deux couleurs douces, reprise dans le rythme des sections.
- Le lettrage manuscrit, réservé à quelques accroches.

### Éléments du flyer à abandonner

- Les tableaux à bordures épaisses et la typographie grasse et condensée (remplacés par des cartes arrondies et des ombres légères).
- Les décorations de type clip-art (chocolats, nœuds) en usage systématique.
- Les fonds saturés : privilégier le blanc crème et l'espace.

### Palette de couleurs

**Couleurs mesurées sur le logo :**

- Corail (lettrage) : `#DF8178` → **couleur d'accent** : écriture manuscrite, bouton « Appeler », survols, touches ponctuelles.
- Turquoise (batteur) : `#92C9CA`
- Vert d'eau (feuillage) : `#A7D3BB`
- Pêche (fleurs) : `#E6A28D`
- Gris anthracite (« Pâtisserie Chocolats ») : `#404040`

**Palette du site :**

- Vert sauge pastel : `#8DB8A6`
- Rose poudré : `#D49CA2`
- Blanc crème : `#FAF7F2`
- Rose clair : `#F2E0E2`
- Brun chocolat : `#49332D`
- Vert pastel clair : `#DCEBE3`
- Corail (accent, issu du logo) : `#DF8178`

**Décision du 20/12/2026 :** le vert principal est le **turquoise du logo `#92C9CA`** (le sauge est abandonné). Palette retenue : crème `#FAF7F2`, turquoise `#92C9CA`, vert d'eau `#DCEBE3`, corail `#DF8178`, rose clair `#F2E0E2`, brun chocolat `#49332D`, et brique `#B5534A` pour le manuscrit et les petits textes corail (le corail n'est pas assez contrasté pour du texte).

L'accent mauve envisagé précédemment est abandonné (absent du logo officiel).

Vérifier les contrastes pour l'accessibilité : le corail et les pastels ne conviennent pas au texte courant sur fond clair ; le texte courant utilise le brun chocolat ou le gris anthracite.

Privilégier les fonds clairs, les contrastes doux et les touches de couleurs pastel.

### Typographie

**Retenue le 20/12/2026 :**
- Titres : **Fraunces**.
- Textes : **Nunito Sans**.
- Touches manuscrites : **Caveat**, avec parcimonie.

### Mise en page retenue

Style « carnet artisanal » : fond crème façon papier, séparateurs en pointillés, cartes à bord brun avec ombre décalée, encadré « commander » en pointillés, petites notes manuscrites. Les photos sont présentées en **vignettes rondes** bordées de blanc.

### Identité visuelle

- Intégrer le logo officiel et ses déclinaisons.
- S'inspirer des illustrations florales et aquarelles du logo et du flyer.
- Utiliser des photographies gourmandes de haute qualité.
- Privilégier les formes arrondies et les ombres légères.
- Ajouter des animations discrètes et fluides.
- Conserver une mise en page aérée et harmonieuse.
- Éviter les interfaces trop chargées ou trop commerciales.

## 3. Structure du site

### Premier lot de pages (décision du 20/12/2026)

- **Page de bienvenue** (`/`).
- **Page catégories** (`/creations`) qui renvoie vers **Chocolats** (`/creations/chocolats`) et **Pâtisseries** (`/creations/patisseries`).
- **Page Contact** (`/contact`).

Menu du premier lot : Accueil · Nos créations · Contact. Les autres pages ci-dessous viennent dans un second temps.

### Éléments communs à toutes les pages

- Numéro de téléphone cliquable (lien `tel:`) dans l'en-tête et le pied de page.
- Sur mobile : bouton « Appeler » fixe, discret, en corail.
- Bandeau d'annonce temporaire activable (ex. date limite des commandes de Noël).

### Page d'accueil

Créer une page d'accueil immersive comprenant :

- Un menu de navigation élégant.
- Une grande photographie de créations artisanales.
- Le nom « Les Délices de Nini ».
- Un slogan : « Des créations artisanales pour des instants gourmands. »
- Un bouton « Découvrir nos créations ».
- Une présentation succincte de l'entreprise.
- Une sélection de créations.
- Une présentation des différentes catégories de produits.
- Une mise en avant des collections saisonnières.
- Une section « Commander » invitant à appeler, avec le numéro cliquable.

### Nos créations

Créer un catalogue exclusivement consultatif avec les catégories suivantes :

**Chocolats artisanaux**
- Caramel au beurre salé.
- Praliné amandes et noisettes.
- Praliné feuilleté.
- Assortiments de chocolats.
- Chocolat noir, lait et blanc.

**Pâtisseries**
- Présentation des créations pâtissières.
- Galerie photographique.
- Créations saisonnières et événementielles, selon les produits réellement proposés.
- Section masquable tant qu'aucun contenu n'est disponible.

**Pâtes à tartiner et gourmandises**
- Caramel au beurre salé.
- Pâte à tartiner praliné.

**Confiseries**
- Orangettes.
- Mendiants.
- Roses des sables.

**Collections saisonnières**
- Chocolats de Noël.
- Fritures en chocolat.
- Autres collections selon les périodes de l'année.

**Vanille**
- Gousses de vanille de Madagascar.

Chaque produit pourra disposer d'une photographie, d'un nom, d'une description, des conditionnements disponibles, d'un tarif indicatif, d'une liste d'allergènes et d'un statut de disponibilité (disponible / hors saison).

Aucun bouton d'achat ou de commande ne devra être présent. Rappeler que les commandes se font par téléphone.

### Notre histoire

Créer une page présentant :

- L'histoire des Délices de Nini.
- La personne à l'origine de l'entreprise.
- Sa passion pour la pâtisserie et la chocolaterie.
- Son savoir-faire artisanal.
- Ses méthodes de fabrication.
- Ses engagements et ses valeurs.

Ne pas inventer d'informations concernant l'entreprise. Prévoir des contenus provisoires facilement modifiables lorsque les informations ne sont pas disponibles.

### Galerie

Créer une galerie photographique moderne mettant en valeur les réalisations de l'entreprise.

Prévoir un affichage en mosaïque, des filtres par catégorie et la possibilité d'agrandir les photographies.

### Tarifs

Créer une page présentant les tarifs et les différents conditionnements de manière claire et élégante.

Les tarifs doivent être facilement modifiables et affichés uniquement à titre informatif.

Afficher clairement : « Les commandes se font uniquement par téléphone », avec le numéro cliquable.

Prévoir également la possibilité d'afficher des catalogues saisonniers et des annonces temporaires.

### Contact

Créer une page de contact comprenant :

- Numéro de téléphone cliquable, mis en avant comme moyen de commande.
- Créneaux pendant lesquels joindre l'entreprise, si disponibles.
- Adresse e-mail.
- Localisation de l'entreprise : carte statique (image) avec lien « Voir l'itinéraire », sans intégration Google Maps.
- Horaires, si disponibles.
- Liens vers Instagram et Facebook.

Aucun formulaire de contact.

## 4. Expérience utilisateur

Le site doit être :

- Responsive sur ordinateur, tablette et smartphone.
- Rapide et fluide.
- Intuitif et accessible.
- Facile à parcourir.
- Optimisé pour le référencement naturel (SEO).
- Compatible avec les principaux navigateurs.
- Dépourvu de fenêtres publicitaires intrusives.

L'expérience utilisateur doit privilégier la découverte des créations, la mise en valeur des photographies et l'accès immédiat au numéro de téléphone.

## 5. Architecture technique

- Next.js en **export statique** (`output: 'export'`, dossier généré `out/`).
- React.
- TypeScript.
- Tailwind CSS.
- Lucide Icons.
- Framer Motion ou des animations CSS légères.

Utiliser une architecture modulaire avec des composants réutilisables.

Centraliser les produits, descriptions, tarifs, allergènes, disponibilités, annonces, photographies et informations de contact dans des fichiers de données uniques afin de faciliter leur modification.

Optimiser les images au moment du build (WebP, tailles multiples), l'optimisation d'images à la volée de Next.js n'étant pas disponible en export statique. Ne stocker dans le dépôt que des sources de taille raisonnable (environ 2000 px de large).

Aucune fonctionnalité côté serveur (pas d'API, pas de base de données).

Prévoir l'intégration ultérieure d'un CMS basé sur Git (Decap CMS ou TinaCMS, branché sur le dépôt GitHub) pour permettre au propriétaire de modifier ses contenus sans connaissances techniques. Dans un premier temps, les contenus sont mis à jour directement dans les fichiers de données.

Ne pas intégrer de solution e-commerce, de passerelle de paiement ou de gestionnaire de commandes.

## 6. Hébergement, nom de domaine et déploiement

### Architecture

```
OVHcloud (registrar : lesdelicesdenini.fr)
      │  délégation DNS (serveurs de noms Cloudflare)
      ▼
Cloudflare (DNS / CDN / HTTPS)
      │
      ▼
Cloudflare Workers – Static Assets (hébergement du dossier out/)
      ▲
      │  CI/CD à chaque git push
GitHub (dépôt privé)
```

### Composants

- **Registrar : OVHcloud.** Nom de domaine `lesdelicesdenini.fr`, durée 5 ans (renouvellement en novembre 2031). Options incluses : DNSSEC et compte e-mail Zimbra Starter. Aucune offre d'hébergement.
- **DNS / CDN / HTTPS : Cloudflare** (plan gratuit). Serveurs de noms du domaine pointés vers Cloudflare.
- **Hébergement : Cloudflare Workers avec Static Assets** (recommandation actuelle de Cloudflare pour les nouveaux projets, à la place de Cloudflare Pages). Configuration limitée au service du dossier statique `out/`, sans script Worker.
- **Code source : GitHub**, dépôt privé.
- **Déploiement continu :** build et mise en ligne automatiques à chaque `git push` sur la branche principale ; URL de prévisualisation pour les autres branches, permettant la validation par la propriétaire avant publication.

### E-mail professionnel

Adresse `contact@lesdelicesdenini.fr` via le compte **Zimbra Starter** inclus avec le domaine OVH (envoi et réception). Enregistrements MX, SPF, DKIM et DMARC reportés dans Cloudflare.

### Points de vigilance

- Nom de domaine enregistré au nom de Nini ou de son entreprise.
- Comptes Cloudflare et GitHub dédiés au projet, avec double authentification, et liste des accès documentée et transmissible.
- Renouvellement automatique du domaine activé.
- Seul coût récurrent : le renouvellement du nom de domaine.

## 7. Référencement et conformité

Prévoir les éléments suivants :

- Métadonnées SEO spécifiques à chaque page.
- Référencement local (dont une fiche Google Business Profile).
- Sitemap XML.
- Fichier robots.txt.
- Balises Open Graph.
- Optimisation des images.
- Textes alternatifs pour les photographies.
- Mentions légales (hébergeur à mentionner : Cloudflare).
- Politique de confidentialité (simplifiée : aucune donnée collectée via le site).
- Aucun cookie non essentiel : pas d'intégration Google Maps ; mesure d'audience sans cookies (Cloudflare Web Analytics) ou absente, afin de ne pas nécessiter de bandeau de consentement.
- Information sur les allergènes.

Ne pas inventer les informations légales ou administratives manquantes.

## 8. Objectif final

Obtenir un site vitrine avec une identité visuelle reconnaissable, inspirée de l'univers des pâtisseries artisanales haut de gamme et des chocolateries indépendantes.

Le résultat doit être élégant, chaleureux, gourmand et professionnel, sans ressembler à un site marchand ou à un template générique.

Commencer par définir l'architecture du projet, le design system, les composants réutilisables et la page d'accueil avant de développer les autres pages. Le plan d'action détaillé figure dans `docs/plan-action.md`.

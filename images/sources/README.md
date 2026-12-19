# Images sources

Déposer ici les photos et visuels **originaux** (JPEG, PNG ou WebP), rangés par dossier :

- `produits/` : une photo par produit (le chemin est indiqué dans `src/data/produits.ts`, champ `image.fichier`)
- `galerie/` : photos de la galerie
- `site/` : visuels généraux (photo d'en-tête, ambiance)

Règles :
- Largeur d'environ **2000 px** maximum (au-delà, le build affiche un avertissement) ;
- Noms de fichiers en minuscules, sans espaces ni accents (ex. `orangettes.jpg`) ;
- Le logo et les éléments vectoriels (SVG) vont dans `public/`, pas ici.

Au lancement de `npm run dev` ou `npm run build`, chaque image est convertie en WebP en plusieurs tailles (480, 960, 1440 et 2000 px) dans `public/images/generees/`. Ce dossier est généré : ne pas le modifier ni le versionner.

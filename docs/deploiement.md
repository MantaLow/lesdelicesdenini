# Déploiement – Cloudflare Workers Static Assets

Chaîne : **GitHub** (`MantaLow/lesdelicesdenini`) → **Workers Builds** (build Cloudflare) → **Worker `lesdelicesdenini`** (fichiers statiques de `out/`) → **lesdelicesdenini.fr**.

La configuration du Worker est dans [`wrangler.jsonc`](../wrangler.jsonc) : aucun script, Cloudflare sert le dossier `out/` produit par `npm run build`.

## Fonctionnement

| Événement | Action Cloudflare | Résultat |
|---|---|---|
| Fusion d'une pull request dans `main` | `npx wrangler deploy` | Mise en production sur le domaine |
| Push sur une autre branche | `npx wrangler versions upload` | URL de prévisualisation (`<version>-lesdelicesdenini.<sous-domaine>.workers.dev`), commentée sur la PR |

## Mise en place (une seule fois, dans le tableau de bord Cloudflare)

Prérequis : la zone `lesdelicesdenini.fr` est au statut **Actif** dans Cloudflare.

1. **Workers & Pages → Create → Import a repository**.
2. Connecter GitHub et autoriser l'application Cloudflare **uniquement** sur le dépôt `lesdelicesdenini`.
3. Paramètres du projet :
   - **Project name** : `lesdelicesdenini` (doit correspondre à `name` dans `wrangler.jsonc`)
   - **Production branch** : `main`
   - **Build command** : `npm run build`
   - **Deploy command** : `npx wrangler deploy`
   - **Non-production branch deploy command** : `npx wrangler versions upload`
   - **Builds for non-production branches** : activé
   - Variable d'environnement de build : `NODE_VERSION` = `22`
4. Lancer le premier déploiement et vérifier l'URL `lesdelicesdenini.<sous-domaine>.workers.dev`.
5. **Worker → Settings → Domains & Routes → Add → Custom domain** : ajouter `lesdelicesdenini.fr`, puis `www.lesdelicesdenini.fr`. Cloudflare crée les enregistrements DNS et le certificat HTTPS.
6. Rediriger `www` vers le domaine nu : **Rules → Redirect Rules** → modèle « Redirect from WWW to root ».
7. Une fois le domaine en place, désactiver l'URL publique `workers.dev` de production si on ne veut pas de doublon (les URL de prévisualisation restent disponibles).

Aucun secret n'est nécessaire dans le dépôt : Workers Builds utilise le compte Cloudflare connecté.

## En local

```bash
npm install
npm run dev        # serveur de développement : http://localhost:3000
npm run build      # export statique dans out/
npm run preview    # build puis service de out/ comme sur Cloudflare (wrangler dev)
```

## Vérifications après le premier déploiement

- `https://lesdelicesdenini.fr` affiche la page d'attente, en HTTPS, sans avertissement.
- `https://lesdelicesdenini.fr/nimporte-quoi` affiche la page 404 avec un statut 404.
- La messagerie Zimbra fonctionne toujours : l'ajout du domaine personnalisé ne doit pas toucher aux enregistrements MX, SPF, DKIM et DMARC.

# Les Délices de Nini – Site vitrine

Site vitrine de la pâtisserie-chocolaterie artisanale Les Délices de Nini (`lesdelicesdenini.fr`).

- Cahier des charges : [`docs/cahier-des-charges.md`](docs/cahier-des-charges.md)
- Plan d'action et avancement : [`docs/plan-action.md`](docs/plan-action.md)
- Consignes pour Claude Code : [`CLAUDE.md`](CLAUDE.md)

Stack : Next.js (export statique) · TypeScript · Tailwind CSS · hébergement Cloudflare Workers Static Assets.

Les commandes se font uniquement par téléphone : le site n'a ni boutique, ni paiement, ni formulaire.

## Démarrer

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # export statique dans out/
npm run lint
```

Node.js 22 ou plus. Déploiement : voir [`docs/deploiement.md`](docs/deploiement.md).

## Où modifier quoi

| Contenu | Fichier |
|---|---|
| Téléphone, e-mail, horaires, réseaux | `src/data/contact.ts` |
| Catégories (et masquage) | `src/data/categories.ts` |
| Produits, tarifs, allergènes | `src/data/produits.ts` |
| Bandeau d'annonce | `src/data/annonces.ts` |
| Photos | `images/sources/` (voir le README du dossier) |

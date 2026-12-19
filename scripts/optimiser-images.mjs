#!/usr/bin/env node
/**
 * Optimisation des images au build (l'optimisation à la volée de Next.js
 * n'existe pas en export statique).
 *
 * Entrée  : images/sources/**\/*.{jpg,jpeg,png,webp}  (≈ 2000 px de large max)
 * Sorties : public/images/generees/<chemin>-<largeur>.webp  (plusieurs tailles)
 *           src/generated/images.json                      (manifeste lu par <ImageOptimisee>)
 *
 * Les deux sorties sont régénérées à chaque `npm run dev` / `npm run build`
 * et ne sont pas versionnées.
 */
import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const RACINE = path.resolve(import.meta.dirname, "..");
const SOURCES = path.join(RACINE, "images", "sources");
const SORTIE = path.join(RACINE, "public", "images", "generees");
const MANIFESTE = path.join(RACINE, "src", "generated", "images.json");

const LARGEURS = [480, 960, 1440, 2000];
const QUALITE = 78;
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const LARGEUR_MAX_CONSEILLEE = 2400;

async function lister(dossier) {
  let entrees;
  try {
    entrees = await readdir(dossier, { withFileTypes: true });
  } catch {
    return [];
  }
  const fichiers = [];
  for (const e of entrees) {
    const chemin = path.join(dossier, e.name);
    if (e.isDirectory()) fichiers.push(...(await lister(chemin)));
    else if (EXTENSIONS.has(path.extname(e.name).toLowerCase())) fichiers.push(chemin);
  }
  return fichiers.sort();
}

async function main() {
  await rm(SORTIE, { recursive: true, force: true });
  await mkdir(SORTIE, { recursive: true });
  await mkdir(path.dirname(MANIFESTE), { recursive: true });

  const manifeste = {};
  const sources = await lister(SOURCES);

  for (const source of sources) {
    const relatif = path.relative(SOURCES, source).split(path.sep).join("/");
    const base = relatif.replace(/\.[^.]+$/, "");
    const image = sharp(source).rotate(); // applique l'orientation EXIF
    const { width, height } = await image.metadata();
    if (!width || !height) {
      console.warn(`⚠ Dimensions illisibles, ignorée : ${relatif}`);
      continue;
    }
    if (width > LARGEUR_MAX_CONSEILLEE) {
      const mo = ((await stat(source)).size / 1e6).toFixed(1);
      console.warn(`⚠ ${relatif} fait ${width} px (${mo} Mo) : réduire la source à ~2000 px.`);
    }

    const largeurs = [...new Set([...LARGEURS.filter((l) => l < width), Math.min(width, 2000)])];
    const variantes = [];
    for (const largeur of largeurs) {
      const nom = `${base}-${largeur}.webp`;
      const destination = path.join(SORTIE, nom);
      await mkdir(path.dirname(destination), { recursive: true });
      await image.clone().resize({ width: largeur }).webp({ quality: QUALITE }).toFile(destination);
      variantes.push({ largeur, src: `/images/generees/${nom}` });
    }
    manifeste[relatif] = { largeur: width, hauteur: height, variantes };
  }

  await writeFile(MANIFESTE, JSON.stringify(manifeste, null, 2) + "\n");
  console.log(`Images optimisées : ${sources.length} source(s) → ${Object.values(manifeste).reduce((n, i) => n + i.variantes.length, 0)} fichier(s) WebP.`);
}

main().catch((erreur) => {
  console.error(erreur);
  process.exit(1);
});

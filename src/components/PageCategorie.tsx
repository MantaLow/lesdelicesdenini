import Link from "next/link";
import type { ReactNode } from "react";
import { CarteProduit } from "@/components/CarteProduit";
import { EncartCommander } from "@/components/EncartCommander";
import { EnTetePage } from "@/components/EnTetePage";
import { GalerieRealisations } from "@/components/GalerieRealisations";
import { categories } from "@/data/categories";
import { galerie } from "@/data/galerie";
import { produits } from "@/data/produits";
import { A_COMPLETER } from "@/types/contenu";

/**
 * Page d'une catégorie : en-tête, produits (fiches consultatives), réalisations en photos,
 * encart « Commander par téléphone ».
 */
export function PageCategorie({
  slug,
  titre,
  accroche,
  sansProduits,
}: {
  slug: string;
  titre: string;
  accroche: string;
  /** Message affiché tant qu'aucun produit n'est renseigné pour la catégorie. */
  sansProduits: ReactNode;
}) {
  const categorie = categories.find((c) => c.slug === slug);
  const produitsCategorie = produits.filter((p) => p.categorie === slug);
  const photos = galerie.filter((p) => p.categorie === slug);

  return (
    <main>
      <EnTetePage accroche={accroche} titre={titre}>
        <p>
          {categorie?.description ??
            `Présentation de la catégorie ${A_COMPLETER}`}
        </p>
        <p className="mt-3 text-sm text-chocolat-doux md:text-base">
          Prix indicatifs · Commandes uniquement par téléphone
        </p>
      </EnTetePage>

      <nav
        aria-label="Fil d'Ariane"
        className="mx-auto w-full max-w-7xl px-5 pb-6 text-sm md:px-10"
      >
        <ol className="flex flex-wrap gap-2 text-chocolat-doux">
          <li>
            <Link
              href="/creations"
              className="underline decoration-corail decoration-2 underline-offset-4 hover:text-chocolat"
            >
              Nos créations
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="font-bold text-chocolat">
            {titre}
          </li>
        </ol>
      </nav>

      <section
        aria-labelledby="titre-produits"
        className="bg-vert-pastel px-5 py-12 md:px-10 md:py-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-7">
          <h2
            id="titre-produits"
            className="text-center font-titre text-3xl font-bold md:text-4xl"
          >
            La carte
          </h2>
          {produitsCategorie.length > 0 ? (
            <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {produitsCategorie.map((p) => (
                <li key={p.slug}>
                  <CarteProduit produit={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-chocolat/40 bg-papier px-6 py-8 text-center leading-relaxed">
              {sansProduits}
            </div>
          )}
        </div>
      </section>

      {photos.length > 0 && (
        <section
          aria-labelledby="titre-realisations"
          className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 pt-12 md:px-10 md:pt-20"
        >
          <div className="text-center">
            <p className="font-manuscrite text-[1.75rem] text-brique md:text-3xl">
              En images
            </p>
            <h2
              id="titre-realisations"
              className="font-titre text-3xl font-bold md:text-4xl"
            >
              Quelques réalisations
            </h2>
          </div>
          <GalerieRealisations photos={photos} />
        </section>
      )}

      <EncartCommander />
    </main>
  );
}

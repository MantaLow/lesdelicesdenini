import Link from "next/link";
import { Phone } from "lucide-react";
import { ImageOptimisee } from "@/components/ImageOptimisee";
import { Telephone, classesBoutonCorail } from "@/components/Telephone";
import { modeAttente } from "@/config/mise-en-ligne";
import { accueil } from "@/data/accueil";
import { categories } from "@/data/categories";
import { A_COMPLETER, type ImageRef } from "@/types/contenu";

/** Vignette ronde bordée de blanc (style retenu : vignettes de la proposition 1). */
function Vignette({ image, taille, sizes, prioritaire = false }: { image: ImageRef; taille: string; sizes: string; prioritaire?: boolean }) {
  return (
    <ImageOptimisee
      image={image}
      sizes={sizes}
      prioritaire={prioritaire}
      className={`${taille} rounded-full border-[7px] border-white object-cover shadow-vignette md:border-[10px]`}
    />
  );
}

export default function PageAccueil() {
  // En production avant ouverture, le layout affiche la page d'attente : rien à rendre ici.
  if (modeAttente) return null;

  const cartes = accueil.categories.map((c) => ({
    ...c,
    categorie: categories.find((cat) => cat.slug === c.slug),
  }));

  return (
    <main>
      {/* ---------- Haut de page ---------- */}
      {/* Haut de page + présentation partagent le même fond : les taches aquarelle
          se fondent d'une section à l'autre au lieu d'être coupées. */}
      <div className="relative isolate overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-20 top-0 h-[22rem] w-[22rem] rounded-full bg-turquoise/40 blur-3xl md:right-10 md:h-[30rem] md:w-[36rem]" />
          <div className="absolute -left-28 top-[26rem] h-80 w-[26rem] rounded-full bg-peche/25 blur-3xl md:top-[24rem]" />
        </div>

      <section>

        <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 pb-12 pt-7 md:grid-cols-2 md:gap-12 md:px-10 md:pb-24 md:pt-18">
          {/* Vignettes rondes (au-dessus du texte sur mobile) */}
          <div className="relative h-72 md:order-2 md:h-[30rem]">
            <div className="absolute right-2 top-0 md:right-5">
              <Vignette image={accueil.photosHaut.principale} taille="h-60 w-60 md:h-[26rem] md:w-[26rem]" sizes="(min-width: 768px) 420px, 240px" prioritaire />
            </div>
            <div className="absolute bottom-0 left-2 md:left-8">
              <Vignette image={accueil.photosHaut.secondaire} taille="h-36 w-36 md:h-60 md:w-60" sizes="(min-width: 768px) 240px, 144px" prioritaire />
            </div>
          </div>

          <div className="flex flex-col gap-4 md:order-1 md:gap-5">
            <p className="-rotate-2 origin-left font-manuscrite text-3xl text-brique md:text-[2.15rem]">
              Pâtisserie &amp; chocolats
            </p>
            <h1 className="font-titre text-[2.75rem] font-bold leading-[1.03] md:text-7xl">
              Les Délices de Nini
            </h1>
            <p className="max-w-md text-lg leading-relaxed md:text-xl">{accueil.slogan}</p>
            <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
              <Link
                href="/creations"
                className="rounded-xl bg-chocolat px-7 py-4 text-center font-bold text-creme transition hover:bg-chocolat-fonce"
              >
                Découvrir nos créations
              </Link>
              <span className="flex items-center justify-center gap-2 text-sm md:text-base">
                <Phone aria-hidden="true" className="h-4 w-4" />
                Commandes par téléphone uniquement
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Présentation ---------- */}
      <section className="mx-auto grid max-w-7xl items-center gap-6 px-5 pb-14 text-center md:grid-cols-12 md:gap-10 md:px-10 md:pb-24 md:text-left">
        <div className="flex justify-center md:col-span-4">
          <div className="relative md:pb-14 md:pr-14">
            <Vignette image={accueil.presentation.photo} taille="h-44 w-44 md:h-72 md:w-72" sizes="(min-width: 768px) 300px, 176px" />
            {/* Seconde vignette : ordinateur uniquement (la version mobile reste inchangée) */}
            <div className="absolute bottom-0 right-0 hidden md:block">
              <Vignette image={accueil.presentation.photoSecondaire} taille="h-40 w-40" sizes="160px" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 md:col-span-8">
          <p className="font-manuscrite text-[1.75rem] text-brique md:text-3xl">{accueil.presentation.accroche}</p>
          <h2 className="font-titre text-3xl font-bold md:text-[2.6rem] md:leading-tight">
            Une pâtisserie-chocolaterie artisanale
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-chocolat-doux md:text-lg">
            {accueil.presentation.texte ?? `${A_COMPLETER} Présentation de Nini : son parcours, ce qu’elle aime créer, sa façon de travailler.`}
          </p>
        </div>
      </section>
      </div>

      {/* ---------- Catégories ---------- */}
      <section className="bg-vert-pastel px-5 py-12 md:px-10 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 md:gap-9">
          <div className="text-center">
            <p className="font-manuscrite text-[1.75rem] text-brique md:text-3xl">Nos créations</p>
            <h2 className="font-titre text-3xl font-bold md:text-[2.75rem]">Que vais-je vous préparer ?</h2>
          </div>
          <ul className="grid gap-7 md:grid-cols-2 md:gap-9">
            {cartes.map(({ slug, titre, image, categorie }) => (
              <li key={slug}>
                <Link
                  href={`/creations/${slug}`}
                  className="group block overflow-hidden rounded-2xl border-2 border-chocolat bg-papier shadow-carnet transition hover:-translate-y-0.5"
                >
                  <ImageOptimisee
                    image={image}
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="h-48 w-full border-b-2 border-chocolat object-cover md:h-72"
                  />
                  <div className="flex flex-col gap-1 px-5 py-4 md:px-6 md:py-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-titre text-2xl font-bold md:text-3xl">
                        {titre}
                      </h3>
                      <span aria-hidden="true" className="font-manuscrite text-2xl text-brique transition group-hover:translate-x-1">
                        par ici →
                      </span>
                    </div>
                    <p className="text-sm text-chocolat-doux md:text-base">
                      {categorie?.description ?? `Description ${A_COMPLETER}`}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Sélection ---------- */}
      <section className="mx-auto flex max-w-7xl flex-col items-center gap-7 px-5 pb-4 pt-12 md:gap-10 md:px-10 md:pt-20">
        <h2 className="font-titre text-3xl font-bold md:text-[2.5rem]">Quelques douceurs</h2>
        <ul className="grid w-full grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {accueil.selection.map(({ image, legende }) => (
            <li key={image.fichier}>
              <figure className="flex flex-col items-center gap-2.5">
                <Vignette image={image} taille="h-36 w-36 md:h-56 md:w-56" sizes="(min-width: 768px) 224px, 144px" />
                <figcaption className="text-center font-manuscrite text-[1.4rem] leading-tight md:text-2xl">{legende}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Commander ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-20">
        <div className="flex flex-col items-center gap-5 rounded-3xl border-2 border-dashed border-brique bg-papier px-6 py-8 text-center md:flex-row md:justify-between md:px-14 md:py-11 md:text-left">
          <div className="flex flex-col gap-1">
            <p className="font-manuscrite text-[1.75rem] text-brique md:text-[2rem]">Un petit coup de fil…</p>
            <h2 className="font-titre text-[1.65rem] font-bold leading-tight md:text-[2.4rem]">
              et votre commande est lancée
            </h2>
          </div>
          <Telephone className={`${classesBoutonCorail} shrink-0 px-7 py-4 text-lg md:px-9 md:py-5 md:text-xl`} />
        </div>
      </section>
    </main>
  );
}

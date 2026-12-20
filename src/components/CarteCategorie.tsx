import Link from "next/link";
import { ImageOptimisee } from "@/components/ImageOptimisee";
import { A_COMPLETER, type ImageRef } from "@/types/contenu";

/** Grande carte « carnet » menant à une catégorie (accueil, page Nos créations). */
export function CarteCategorie({
  href,
  titre,
  description,
  image,
  grande = false,
}: {
  href: string;
  titre: string;
  description: string | null;
  image: ImageRef;
  /** Image plus haute (page Nos créations). */
  grande?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl border-2 border-chocolat bg-papier shadow-carnet transition hover:-translate-y-0.5"
    >
      <ImageOptimisee
        image={image}
        sizes="(min-width: 768px) 600px, 100vw"
        className={`w-full border-b-2 border-chocolat object-cover ${grande ? "h-56 md:h-96" : "h-48 md:h-72"}`}
      />
      <div className="flex flex-col gap-1 px-5 py-4 md:px-6 md:py-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-titre text-2xl font-bold md:text-3xl">{titre}</h3>
          <span
            aria-hidden="true"
            className="font-manuscrite text-2xl text-brique transition group-hover:translate-x-1"
          >
            par ici →
          </span>
        </div>
        <p className="text-sm text-chocolat-doux md:text-base">
          {description ?? `Description ${A_COMPLETER}`}
        </p>
      </div>
    </Link>
  );
}

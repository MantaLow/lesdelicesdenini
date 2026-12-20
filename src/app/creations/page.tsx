import type { Metadata } from "next";
import { CarteCategorie } from "@/components/CarteCategorie";
import { EncartCommander } from "@/components/EncartCommander";
import { EnTetePage } from "@/components/EnTetePage";
import { modeAttente } from "@/config/mise-en-ligne";
import { categories } from "@/data/categories";
import { categoriesLot1 } from "@/data/creations";

export const metadata: Metadata = {
  title: "Nos créations",
  description:
    "Chocolats et pâtisseries artisanaux des Délices de Nini, à commander par téléphone.",
};

export default function PageCreations() {
  if (modeAttente) return null;

  return (
    <main>
      <EnTetePage accroche="Fait maison" titre="Nos créations">
        <p>
          Chocolats et pâtisseries, préparés à la main. Toutes les commandes se
          passent par téléphone.
        </p>
      </EnTetePage>

      <section className="mx-auto w-full max-w-7xl px-5 md:px-10">
        <ul className="grid gap-8 md:grid-cols-2 md:gap-10">
          {categoriesLot1.map(({ slug, titre, image }) => (
            <li key={slug}>
              <CarteCategorie
                href={`/creations/${slug}`}
                titre={titre}
                description={
                  categories.find((c) => c.slug === slug)?.description ?? null
                }
                image={image}
                grande
              />
            </li>
          ))}
        </ul>
      </section>

      <EncartCommander />
    </main>
  );
}

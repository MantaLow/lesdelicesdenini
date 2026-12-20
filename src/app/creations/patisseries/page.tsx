import type { Metadata } from "next";
import { PageCategorie } from "@/components/PageCategorie";
import { modeAttente } from "@/config/mise-en-ligne";
import { A_COMPLETER } from "@/types/contenu";

export const metadata: Metadata = {
  title: "Pâtisseries",
  description:
    "Les pâtisseries artisanales des Délices de Nini : tartes, entremets, gâteaux. Commandes par téléphone.",
};

export default function PagePatisseries() {
  if (modeAttente) return null;

  return (
    <PageCategorie
      slug="patisseries"
      titre="Pâtisseries"
      accroche="Pâtisseries maison"
      sansProduits={
        <>
          <p className="font-titre text-xl font-bold">
            Liste des pâtisseries {A_COMPLETER}
          </p>
          <p className="mt-2 text-chocolat-doux">
            En attendant, découvrez ci-dessous quelques réalisations, et appelez
            pour en parler.
          </p>
        </>
      }
    />
  );
}

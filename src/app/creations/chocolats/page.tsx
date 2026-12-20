import type { Metadata } from "next";
import { PageCategorie } from "@/components/PageCategorie";
import { modeAttente } from "@/config/mise-en-ligne";
import { A_COMPLETER } from "@/types/contenu";

export const metadata: Metadata = {
  title: "Chocolats",
  description:
    "Les chocolats artisanaux des Délices de Nini : bonbons, pralinés, assortiments. Commandes par téléphone.",
};

export default function PageChocolats() {
  if (modeAttente) return null;

  return (
    <PageCategorie
      slug="chocolats"
      titre="Chocolats"
      accroche="Chocolats artisanaux"
      sansProduits={<p>Liste des chocolats {A_COMPLETER}</p>}
    />
  );
}

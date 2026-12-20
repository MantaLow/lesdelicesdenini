import type { ReactNode } from "react";

/** Mise en page des pages de texte (mentions légales, confidentialité…), style « carnet ». */
export function PageTexte({
  accroche,
  titre,
  miseAJour,
  children,
}: {
  accroche: string;
  titre: string;
  miseAJour?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 md:px-10 md:py-20">
      <header className="mb-8 text-center md:mb-10">
        <p className="font-manuscrite text-[1.75rem] text-brique md:text-3xl">
          {accroche}
        </p>
        <h1 className="font-titre text-4xl font-bold md:text-5xl">{titre}</h1>
        {miseAJour && (
          <p className="mt-3 text-sm text-chocolat-doux">
            Dernière mise à jour : {miseAJour}
          </p>
        )}
      </header>
      <div className="flex flex-col gap-8 rounded-3xl border-2 border-dashed border-pointilles bg-papier px-6 py-8 leading-relaxed md:gap-10 md:px-12 md:py-12">
        {children}
      </div>
    </main>
  );
}

/** Une section de page de texte. */
export function SectionTexte({
  titre,
  children,
}: {
  titre: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-titre text-2xl font-bold">{titre}</h2>
      <div className="flex flex-col gap-3 [&_a]:font-bold [&_a]:underline [&_a]:decoration-corail [&_a]:decoration-2 [&_a]:underline-offset-4 hover:[&_a]:decoration-chocolat [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

/** Ligne « libellé : valeur » ; valeur manquante → [À COMPLÉTER]. */
export function Info({
  libelle,
  valeur,
}: {
  libelle: string;
  valeur: ReactNode;
}) {
  return (
    <p>
      <span className="font-bold">{libelle} : </span>
      {valeur}
    </p>
  );
}

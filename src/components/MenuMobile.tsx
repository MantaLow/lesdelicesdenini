"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { NavigationPrincipale } from "@/components/NavigationPrincipale";

/** Bouton « menu » et panneau de navigation, sur petits écrans uniquement. */
export function MenuMobile() {
  const [ouvert, setOuvert] = useState(false);
  const idPanneau = useId();

  useEffect(() => {
    if (!ouvert) return;
    const fermerAvecEchap = (e: KeyboardEvent) =>
      e.key === "Escape" && setOuvert(false);
    document.addEventListener("keydown", fermerAvecEchap);
    return () => document.removeEventListener("keydown", fermerAvecEchap);
  }, [ouvert]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={ouvert}
        aria-controls={idPanneau}
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOuvert((o) => !o)}
        className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-chocolat"
      >
        {ouvert ? (
          <X aria-hidden="true" className="h-6 w-6" />
        ) : (
          <Menu aria-hidden="true" className="h-6 w-6" />
        )}
      </button>

      <div
        id={idPanneau}
        hidden={!ouvert}
        className="absolute inset-x-0 top-full border-b-2 border-dashed border-pointilles bg-creme px-5 pb-5 pt-2 shadow-lg"
      >
        <NavigationPrincipale vertical onNaviguer={() => setOuvert(false)} />
      </div>
    </div>
  );
}

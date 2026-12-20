import { Telephone, classesBoutonCorail } from "@/components/Telephone";

/** Bouton « Appeler » fixé en bas de l'écran sur mobile. */
export function BoutonAppelerMobile() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 p-4 md:hidden">
      <Telephone
        libelle="Appeler pour commander"
        className={`${classesBoutonCorail} pointer-events-auto h-14 w-full text-lg shadow-[0_10px_24px_rgb(73_51_45/0.28)]`}
      />
    </div>
  );
}

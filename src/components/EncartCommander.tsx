import { Telephone, classesBoutonCorail } from "@/components/Telephone";

/** Encadré en pointillés « Un petit coup de fil… et votre commande est lancée ». */
export function EncartCommander() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-10 md:px-10 md:py-20">
      <div className="flex flex-col items-center gap-5 rounded-3xl border-2 border-dashed border-brique bg-papier px-6 py-8 text-center md:flex-row md:justify-between md:px-14 md:py-11 md:text-left">
        <div className="flex flex-col gap-1">
          <p className="font-manuscrite text-[1.75rem] text-brique md:text-[2rem]">
            Un petit coup de fil…
          </p>
          <h2 className="font-titre text-[1.65rem] font-bold leading-tight md:text-[2.4rem]">
            et votre commande est lancée
          </h2>
        </div>
        <Telephone
          className={`${classesBoutonCorail} shrink-0 px-7 py-4 text-lg md:px-9 md:py-5 md:text-xl`}
        />
      </div>
    </section>
  );
}

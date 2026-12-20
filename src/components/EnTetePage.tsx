import type { ReactNode } from "react";

/** En-tête des pages intérieures : accroche manuscrite, titre, chapeau, sur fond aquarelle. */
export function EnTetePage({
  accroche,
  titre,
  children,
}: {
  accroche: string;
  titre: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-24 -top-10 h-72 w-[28rem] rounded-full bg-turquoise/35 blur-3xl" />
        <div className="absolute -left-28 top-16 h-64 w-96 rounded-full bg-peche/20 blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-5 pb-10 pt-12 text-center md:pb-14 md:pt-20">
        <p className="-rotate-2 font-manuscrite text-[1.75rem] text-brique md:text-3xl">
          {accroche}
        </p>
        <h1 className="font-titre text-4xl font-bold leading-tight md:text-6xl">
          {titre}
        </h1>
        {children && (
          <div className="mt-1 max-w-2xl text-base leading-relaxed md:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

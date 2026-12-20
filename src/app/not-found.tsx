import Link from "next/link";

export const metadata = { title: "Page introuvable" };

export default function PageIntrouvable() {
  return (
    <main className="relative isolate flex flex-1 flex-col items-center justify-center overflow-x-clip px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-10 h-72 w-96 -translate-x-1/2 rounded-full bg-turquoise/30 blur-3xl" />
      </div>
      <p className="-rotate-2 font-manuscrite text-3xl text-brique">Oups…</p>
      <h1 className="mt-2 font-titre text-4xl font-bold md:text-5xl">
        Cette page n’existe pas
      </h1>
      <p className="mt-4 text-chocolat-doux">
        La page demandée a peut-être été déplacée.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-chocolat px-7 py-4 font-bold text-creme transition hover:bg-chocolat-fonce"
      >
        Retour à l’accueil
      </Link>
    </main>
  );
}

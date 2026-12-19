import Link from "next/link";

export const metadata = { title: "Page introuvable" };

export default function PageIntrouvable() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-titre text-6xl text-chocolat" aria-hidden="true">
        404
      </p>
      <h1 className="mt-4 font-titre text-3xl text-chocolat">Cette page n&apos;existe pas</h1>
      <p className="mt-4 text-anthracite">La page demandée a peut-être été déplacée.</p>
      <Link
        href="/"
        className="mt-8 text-chocolat underline decoration-corail decoration-2 underline-offset-4"
      >
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}

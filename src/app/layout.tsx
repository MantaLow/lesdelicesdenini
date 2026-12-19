import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lesdelicesdenini.fr"),
  title: {
    default: "Les Délices de Nini – Pâtisserie et chocolats artisanaux",
    template: "%s – Les Délices de Nini",
  },
  description: "Des créations artisanales pour des instants gourmands.",
  // Page d'attente : ne pas indexer avant la mise en ligne du site (phase 8).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

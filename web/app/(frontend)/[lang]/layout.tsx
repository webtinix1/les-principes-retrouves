import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/lib/site-config";
import { getTexte } from "@/lib/contenu";
import { LANGUES } from "@/lib/i18n";
import { langueDe } from "@/lib/i18n-serveur";
import { langueIndexee } from "@/lib/seo";
import "../globals.css";
// Charte du prototype maître V16 (Georgia / Arial, polices système : aucun téléchargement).
import "../v16.css";
// Améliorations UI/UX (audit) : complète v16.css sans la modifier.
import "../ux.css";

// Seules langues servies : toute autre valeur de `[lang]` est une 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGUES.map((lang) => ({ lang }));
}

/** Couleur de la barre du navigateur mobile : bleu marine de la charte V16. */
export const viewport: Viewport = { themeColor: "#0B2A4A" };

// Métadonnées par défaut : éditables dans le back-office, global « Site —
// Navigation et pied de page » (section « Référencement »), dans la langue de la page.
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const langue = await langueDe(params);
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: await getTexte("site_navigation.seo.titre_defaut", undefined, langue),
      template: await getTexte("site_navigation.seo.modele_titre", undefined, langue),
    },
    description: await getTexte("site_navigation.seo.description", undefined, langue),
    twitter: {
      card: "summary_large_image",
    },
    // Langue pas encore traduite (repli sur le français) : servie, mais pas indexée.
    ...(langueIndexee(langue) ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Racine de toutes les pages publiques : `<html lang>` suit la langue de la page. */
export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const langue = await langueDe(params);
  return (
    <html lang={langue}>
      <body>{children}</body>
    </html>
  );
}

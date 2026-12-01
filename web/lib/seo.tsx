import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { LANGUE_DEFAUT, LANGUES, LOCALE_OG, urlLangue, type Langue } from "@/lib/i18n";

/**
 * Langues dont les pages sont proposées aux moteurs de recherche.
 *
 * Tant qu'une langue n'est pas traduite, ses pages affichent le texte français
 * (repli Payload) : les indexer créerait du contenu dupliqué et des hreflang
 * trompeurs. Elles restent servies normalement (sélecteur de langue, liens),
 * mais en `noindex` et hors du sitemap. Une fois les traductions relues,
 * ajouter la langue dans la variable d'environnement LANGUES_INDEXEES
 * (ex. « fr,en,es ») suffit, sans changer le code.
 */
export const LANGUES_INDEXEES: readonly Langue[] = (() => {
  const brut = (process.env.LANGUES_INDEXEES ?? "").split(",").map((l) => l.trim());
  const liste = LANGUES.filter((l) => brut.includes(l));
  return liste.includes(LANGUE_DEFAUT) ? liste : [LANGUE_DEFAUT, ...liste];
})();

export function langueIndexee(langue: Langue): boolean {
  return LANGUES_INDEXEES.includes(langue);
}

/** Image de partage par défaut (1200 × 630). */
const IMAGE_PARTAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: siteConfig.name };

type ImagePartage = { url: string; width?: number; height?: number; alt?: string };

/** Le titre contient-il déjà le nom du site ? (évite « … Principes Retrouvés | Les Principes Retrouvés »). */
function contientNomSite(title: string): boolean {
  return /principes retrouv[ée]s/i.test(title);
}

/**
 * Construit les métadonnées d'une page (title/description + Open Graph) :
 * URL canonique de la langue, alternates hreflang des langues indexées
 * (+ x-default → français). `path` est l'adresse SANS préfixe de langue
 * (« /manifeste »). `prive` : page propre à un visiteur (jamais indexée).
 */
export function pageMetadata({
  title,
  description,
  path,
  langue = LANGUE_DEFAUT,
  prive = false,
  article,
  image,
}: {
  title: string;
  description: string;
  path: string;
  langue?: Langue;
  prive?: boolean;
  article?: { publie?: string | null; modifie?: string | null; auteurs?: string[] };
  image?: ImagePartage | null;
}): Metadata {
  const url = urlLangue(siteConfig.url, langue, path);
  const languages: Record<string, string> = Object.fromEntries(
    LANGUES_INDEXEES.map((l) => [l, urlLangue(siteConfig.url, l, path)]),
  );
  languages["x-default"] = urlLangue(siteConfig.url, LANGUE_DEFAUT, path);
  const titreComplet = contientNomSite(title) ? title : `${title} | ${siteConfig.name}`;
  const images = [image ?? IMAGE_PARTAGE];
  const indexable = !prive && langueIndexee(langue);
  return {
    title: contientNomSite(title) ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    ...(indexable ? {} : { robots: { index: false, follow: !prive } }),
    openGraph: {
      title: titreComplet,
      description,
      url,
      siteName: siteConfig.name,
      locale: LOCALE_OG[langue],
      alternateLocale: LANGUES_INDEXEES.filter((l) => l !== langue).map((l) => LOCALE_OG[l]),
      images,
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.publie ?? undefined,
            modifiedTime: article.modifie ?? undefined,
            authors: article.auteurs,
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: titreComplet,
      description,
      images,
    },
  };
}

/** Données structurées JSON-LD de l'organisation (rendues une fois, sur l'accueil). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${siteConfig.url}/#organisation`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: new URL("/icon.png", siteConfig.url).href,
    description: siteConfig.description,
    founder: { "@type": "Person", name: siteConfig.author },
    location: { "@type": "Place", name: siteConfig.locus },
  };
}

/** JSON-LD du site lui-même (nom, langues). */
export function siteWebJsonLd(langue: Langue) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#site`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: langue,
    publisher: { "@id": `${siteConfig.url}/#organisation` },
  };
}

/** Fil d'Ariane JSON-LD : [libellé, chemin sans préfixe de langue][]. */
export function filArianeJsonLd(langue: Langue, etapes: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: etapes.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: urlLangue(siteConfig.url, langue, path),
    })),
  };
}

/** Adresse absolue (image, page) à partir d'un chemin du site. */
export function urlAbsolue(chemin: string): string {
  return new URL(chemin, siteConfig.url).href;
}

/**
 * Balise <script type="application/ld+json"> prête à insérer. Les « < » sont
 * échappés : un texte saisi au back-office contenant « </script> » ne peut pas
 * sortir de la balise.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

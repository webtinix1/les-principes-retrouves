import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { LANGUE_DEFAUT, LANGUES, LOCALE_OG, urlLangue, type Langue } from "@/lib/i18n";

/**
 * Construit les métadonnées d'une page (title/description + Open Graph) :
 * URL canonique de la langue, alternates hreflang fr / en / es (+ x-default → français).
 * `path` est l'adresse SANS préfixe de langue (« /manifeste »).
 */
export function pageMetadata({
  title,
  description,
  path,
  langue = LANGUE_DEFAUT,
}: {
  title: string;
  description: string;
  path: string;
  langue?: Langue;
}): Metadata {
  const url = urlLangue(siteConfig.url, langue, path);
  const languages: Record<string, string> = Object.fromEntries(
    LANGUES.map((l) => [l, urlLangue(siteConfig.url, l, path)]),
  );
  languages["x-default"] = languages[LANGUE_DEFAUT];
  const ogImage = "/opengraph-image.png";
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: LOCALE_OG[langue],
      alternateLocale: LANGUES.filter((l) => l !== langue).map((l) => LOCALE_OG[l]),
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage],
    },
  };
}

/** Données structurées JSON-LD de l'organisation (rendues une fois, sur l'accueil). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    founder: { "@type": "Person", name: siteConfig.author },
    location: { "@type": "Place", name: siteConfig.locus },
  };
}

/** Balise <script type="application/ld+json"> prête à insérer. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

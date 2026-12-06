import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { NAV_PAGES, FOOTER_LINKS } from "@/lib/navigation";
import { PAGES_AJOUTEES } from "@/lib/pages-ajoutees";
import { textesDe } from "@/content/lectures";
import { getRecueils } from "@/lib/cms";
import { getArticles } from "@/lib/blog";
import { TOMES } from "@/lib/librairie/statuts";
import { LANGUE_DEFAUT, urlLangue } from "@/lib/i18n";
import { LANGUES_INDEXEES } from "@/lib/seo";

export const revalidate = 3600;

/** Pages propres à un visiteur (connexion, compte) : jamais dans le sitemap. */
const PRIVEES = new Set(["/espace-utilisateurs"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = new Map<string, string | undefined>([["/", undefined]]);
  for (const p of [...NAV_PAGES, ...FOOTER_LINKS]) {
    const h = p.href.split("#")[0];
    if (h.startsWith("/") && !PRIVEES.has(h)) routes.set(h, undefined);
  }
  for (const p of PAGES_AJOUTEES) routes.set(p.href, undefined);
  // Textes en accès libre (lus dans le back-office) : sommaire de chaque tome, puis chaque texte.
  for (const recueil of await getRecueils(LANGUE_DEFAUT)) {
    routes.set(`/ouvrage/${recueil.tome}`, undefined);
    for (const texte of textesDe(recueil)) routes.set(`/ouvrage/${recueil.tome}/${texte.slug}`, undefined);
  }
  for (const tome of Object.keys(TOMES)) routes.set(`/librairie/${tome}`, undefined);
  // Articles publiés du blog, avec leur date de publication.
  for (const article of await getArticles(LANGUE_DEFAUT)) routes.set(`/blog/${article.slug}`, article.date);
  // Une entrée par page et par langue indexée, chacune avec ses alternates hreflang.
  const alternates = (path: string) => ({
    languages: {
      ...Object.fromEntries(LANGUES_INDEXEES.map((l) => [l, urlLangue(siteConfig.url, l, path)])),
      "x-default": urlLangue(siteConfig.url, LANGUE_DEFAUT, path),
    },
  });
  return [...routes].flatMap(([path, date]) =>
    LANGUES_INDEXEES.map((langue) => ({
      url: urlLangue(siteConfig.url, langue, path),
      ...(date ? { lastModified: date } : {}),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: alternates(path),
    })),
  );
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { NAV_PAGES, FOOTER_LINKS } from "@/lib/navigation";
import { RECUEILS, textesDe } from "@/content/lectures";
import { getArticles } from "@/lib/blog";
import { LANGUES, LANGUE_DEFAUT, urlLangue } from "@/lib/i18n";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = new Set<string>(["/"]);
  for (const p of [...NAV_PAGES, ...FOOTER_LINKS]) {
    routes.add(p.href.split("#")[0]);
  }
  // Textes en accès libre : sommaire de chaque tome, puis chaque texte.
  for (const recueil of RECUEILS) {
    routes.add(`/ouvrage/${recueil.tome}`);
    for (const texte of textesDe(recueil)) routes.add(`/ouvrage/${recueil.tome}/${texte.slug}`);
  }
  for (const tome of ["tome-i", "tome-ii"]) routes.add(`/librairie/${tome}`);
  // Articles publiés du blog (les trois versions : repli sur le français si non traduit).
  for (const article of await getArticles(LANGUE_DEFAUT)) routes.add(`/blog/${article.slug}`);
  // Une entrée par page et par langue, chacune avec ses alternates hreflang.
  const alternates = (path: string) => ({
    languages: {
      ...Object.fromEntries(LANGUES.map((l) => [l, urlLangue(siteConfig.url, l, path)])),
      "x-default": urlLangue(siteConfig.url, LANGUE_DEFAUT, path),
    },
  });
  return [...routes].flatMap((path) =>
    LANGUES.map((langue) => ({
      url: urlLangue(siteConfig.url, langue, path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: alternates(path),
    })),
  );
}

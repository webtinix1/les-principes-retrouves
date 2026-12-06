import { revalidatePath } from "next/cache";
import { cheminsOuvrage } from "@/content/lectures";
import { FOOTER_LINKS, NAV_PAGES } from "@/lib/navigation";
import { PAGES_AJOUTEES } from "@/lib/pages-ajoutees";
import { LANGUES } from "@/payload/localisation";

/**
 * Un chemin public dans chaque langue : « /manifeste » → /fr/manifeste,
 * /en/manifeste, /es/manifeste ; « / » → /fr, /en, /es. Le chemin d'origine
 * (sans préfixe) est conservé : l'invalider ne coûte rien.
 */
function cheminsParLangue(chemin: string): string[] {
  const racine = chemin === "/" || chemin === "";
  return [chemin, ...LANGUES.map((l) => (racine ? `/${l}` : `/${l}${chemin}`))];
}

/**
 * Invalide le cache ISR des pages publiques après une modification dans le
 * back-office, dans les trois langues. Hors contexte de requête Next (seed,
 * scripts), revalidatePath lève : on l'ignore — le rendu suivant relira la
 * base de toute façon.
 */
export function revaliderChemins(chemins: string[]): void {
  for (const chemin of chemins.flatMap(cheminsParLangue)) {
    try {
      revalidatePath(chemin);
    } catch {
      /* hors requête Next : rien à invalider */
    }
  }
}

/** Textes communs (navigation, interface) : tout le site est revalidé. */
export function revaliderSite(): void {
  for (const chemin of ["/", ...LANGUES.map((l) => `/${l}`)]) {
    try {
      revalidatePath(chemin, "layout");
    } catch {
      /* hors requête Next : rien à invalider */
    }
  }
  // Les pages prérendues par generateStaticParams ne suivent pas toujours la
  // revalidation de layout : on les nomme une à une.
  revaliderChemins([
    ...NAV_PAGES.map((p) => p.href),
    ...PAGES_AJOUTEES.map((p) => p.href),
    ...FOOTER_LINKS.map((l) => l.href.split("#")[0]),
    ...cheminsOuvrage(),
  ]);
}

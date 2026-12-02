import { LANGUE_DEFAUT, LANGUES, type Langue } from "@/payload/localisation";

/**
 * Langues du site et adresses localisées.
 *
 * Français = langue de référence, SANS préfixe (`/manifeste`) ; anglais et
 * espagnol sont préfixés (`/en/manifeste`, `/es/manifeste`). En interne, le
 * français est servi sous `/fr/...` (réécriture par `proxy.ts`).
 * Module sans dépendance serveur : utilisable aussi dans les composants client.
 */
export { LANGUES, LANGUE_DEFAUT, type Langue };

/** Nom du cookie de préférence de langue (un an). */
export const COOKIE_LANGUE = "langue";
export const DUREE_COOKIE_LANGUE = 60 * 60 * 24 * 365;

export function estLangue(valeur: unknown): valeur is Langue {
  return typeof valeur === "string" && (LANGUES as readonly string[]).includes(valeur);
}

/** Libellé court affiché dans le sélecteur, et nom de la langue (dans sa langue). */
export const LIBELLE_LANGUE: Record<Langue, { court: string; nom: string }> = {
  fr: { court: "FR", nom: "Français" },
  en: { court: "EN", nom: "English" },
  es: { court: "ES", nom: "Español" },
  pt: { court: "PT", nom: "Português" },
};

/** Locale Intl de chaque langue (dates, nombres). */
export const LOCALE_INTL: Record<Langue, string> = { fr: "fr-FR", en: "en-GB", es: "es-ES", pt: "pt-PT" };

/** Locale Open Graph de chaque langue. */
export const LOCALE_OG: Record<Langue, string> = { fr: "fr_FR", en: "en_GB", es: "es_ES", pt: "pt_PT" };

/** Date longue (« 27 novembre 2026 ») dans la langue donnée. */
export function formaterDate(date: string | number | Date, langue: Langue, options?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(LOCALE_INTL[langue], options ?? { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(date),
  );
}

/** Sépare un chemin de sa langue : `/en/manifeste` → { langue: "en", chemin: "/manifeste" }. */
export function separerLangue(pathname: string): { langue: Langue; chemin: string; prefixe: boolean } {
  const m = /^\/([a-z]{2})(?=\/|$)/.exec(pathname);
  if (m && estLangue(m[1])) {
    return { langue: m[1], chemin: pathname.slice(3) || "/", prefixe: true };
  }
  return { langue: LANGUE_DEFAUT, chemin: pathname || "/", prefixe: false };
}

/** Adresse interne à localiser ? (ni externe, ni ancre seule, ni API/admin, ni fichier). */
function estLocalisable(href: string): boolean {
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const nom = href.split(/[?#]/)[0];
  if (/^\/(api|admin|_next)(\/|$)/.test(nom)) return false;
  if (/\.[a-z0-9]{2,5}$/i.test(nom)) return false;
  return true;
}

/**
 * Adresse d'une page dans la langue donnée.
 *   cheminLangue("en", "/manifeste#x") → "/en/manifeste#x"
 *   cheminLangue("fr", "/manifeste")   → "/manifeste"
 * Les liens externes, ancres, `/api`, `/admin` et fichiers sont renvoyés tels quels.
 */
export function cheminLangue(langue: Langue, href: string): string {
  if (!estLocalisable(href)) return href;
  const { chemin } = separerLangue(href.split(/[?#]/)[0]);
  const reste = href.slice(href.split(/[?#]/)[0].length);
  if (langue === LANGUE_DEFAUT) return chemin + reste;
  return (chemin === "/" ? `/${langue}` : `/${langue}${chemin}`) + reste;
}

/** URL absolue d'une page (canonique, hreflang, sitemap). */
export function urlLangue(base: string, langue: Langue, chemin: string): string {
  return new URL(cheminLangue(langue, chemin), base).toString();
}

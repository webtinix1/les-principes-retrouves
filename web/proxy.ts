import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_LANGUE, estLangue, LANGUE_DEFAUT, LANGUES, separerLangue, type Langue } from "@/lib/i18n";

/**
 * Routage des trois langues.
 *   - français SANS préfixe (`/manifeste`), servi en interne sous `/fr/...` ;
 *   - anglais `/en/...`, espagnol `/es/...` ;
 *   - `/fr/...` est redirigé vers l'adresse sans préfixe (une seule adresse par page) ;
 *   - première visite en français : si le cookie `langue` (ou, à défaut,
 *     `Accept-Language`) désigne l'anglais ou l'espagnol, redirection vers
 *     la même page préfixée. Les robots ne sont jamais redirigés.
 * `/api`, `/admin`, `/_next` et les fichiers statiques sont exclus par le matcher.
 */

/** Robots d'indexation, aperçus de liens, outils d'audit : jamais redirigés. */
const ROBOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|pingdom|lighthouse|headless|monitor/i;

/** Première langue du site désignée par l'en-tête `Accept-Language` (par ordre de préférence). */
function langueDuNavigateur(entete: string | null): Langue | null {
  if (!entete) return null;
  const choix = entete
    .split(",")
    .map((part, ordre) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { tag: tag.trim().toLowerCase(), q: q ? Number(q.slice(2)) : 1, ordre };
    })
    .filter((c) => c.tag && c.tag !== "*" && Number.isFinite(c.q) && c.q > 0)
    .sort((a, b) => b.q - a.q || a.ordre - b.ordre);
  for (const { tag } of choix) {
    const base = tag.split("-")[0];
    if (estLangue(base)) return base;
  }
  return null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { langue, chemin, prefixe } = separerLangue(pathname);
  const cible = (nouveauChemin: string) => {
    const url = request.nextUrl.clone();
    url.pathname = nouveauChemin;
    return url;
  };

  // `/fr/...` : une seule adresse pour le français, sans préfixe.
  if (prefixe && langue === LANGUE_DEFAUT) {
    return NextResponse.redirect(cible(chemin), 308);
  }

  // Adresse déjà en anglais ou en espagnol : rien à faire.
  if (prefixe) return NextResponse.next();

  // Adresse française : détection de la langue à la première visite.
  const methode = request.method;
  const ua = request.headers.get("user-agent") ?? "";
  if ((methode === "GET" || methode === "HEAD") && ua && !ROBOT.test(ua)) {
    const cookie = request.cookies.get(COOKIE_LANGUE)?.value;
    const preferee = estLangue(cookie) ? cookie : langueDuNavigateur(request.headers.get("accept-language"));
    if (preferee && preferee !== LANGUE_DEFAUT && (LANGUES as readonly string[]).includes(preferee)) {
      const reponse = NextResponse.redirect(cible(`/${preferee}${chemin === "/" ? "" : chemin}`), 307);
      reponse.headers.set("Vary", "Accept-Language, Cookie");
      return reponse;
    }
  }

  const reponse = NextResponse.rewrite(cible(`/${LANGUE_DEFAUT}${chemin === "/" ? "" : chemin}`));
  reponse.headers.set("Vary", "Accept-Language, Cookie");
  return reponse;
}

export const config = {
  // Hors /api, /admin, /_next, /__nextjs et tout chemin portant une extension (fichiers statiques).
  matcher: ["/((?!api/|api$|admin/|admin$|_next|__nextjs|.*\\..*).*)"],
};

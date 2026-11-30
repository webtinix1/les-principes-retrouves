import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { estLangue, LANGUE_DEFAUT, type Langue } from "@/lib/i18n";

/**
 * Langue de la page en cours de rendu (segment racine `[lang]`), lisible depuis
 * n'importe quel composant serveur sans faire passer la propriété.
 * Hors d'une requête (génération statique sans paramètre), renvoie le français.
 */
export async function langueCourante(): Promise<Langue> {
  try {
    const l = await lang();
    return estLangue(l) ? l : LANGUE_DEFAUT;
  } catch {
    return LANGUE_DEFAUT;
  }
}

/** Langue du paramètre de route `lang` d'une page ou d'un layout (404 si inconnue). */
export async function langueDe(params: Promise<{ lang: string }>): Promise<Langue> {
  const { lang: valeur } = await params;
  if (!estLangue(valeur)) notFound();
  return valeur;
}

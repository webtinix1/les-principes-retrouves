import type { Langue } from "@/payload/localisation";

/**
 * Pages de recherche ajoutées au menu (Déclin, Kongo–Kemet, Le Seuil, Carnet).
 * Elles vivent hors de `NAV_PAGES` : leurs libellés sont dans le code (pas de
 * champ du back-office), les pages traduisent leur contenu elles-mêmes (`choisir`).
 * `apres` : entrée du menu qu'elles suivent ; `sinonAvant` : repli si cette
 * entrée est absente de la liste concernée (pages voisines, qui n'ont pas le blog).
 */
export type PageAjoutee = {
  page_id: string;
  href: string;
  apres: string;
  sinonAvant?: string;
  labels: Record<Langue, string>;
};

export const PAGES_AJOUTEES: PageAjoutee[] = [
  {
    page_id: "declin",
    href: "/declin",
    apres: "seuil",
    labels: {
      fr: "Le Déclin annoncé de l’Occident",
      en: "The Announced Decline of the West",
      es: "El declive anunciado de Occidente",
      pt: "O declínio anunciado do Ocidente",
    },
  },
  {
    page_id: "kongo_kemet",
    href: "/kongo-kemet",
    apres: "declin",
    labels: { fr: "Kongo–Kemet", en: "Kongo–Kemet", es: "Kongo–Kemet", pt: "Kongo–Kemet" },
  },
  {
    page_id: "maat_sigma",
    href: "/seuil",
    apres: "kongo_kemet",
    labels: { fr: "Le Seuil", en: "The Threshold", es: "El Umbral", pt: "O Limiar" },
  },
  {
    page_id: "carnet",
    href: "/carnet",
    apres: "blog",
    sinonAvant: "utilisateurs",
    labels: {
      fr: "Carnet de recherche",
      en: "Research notebook",
      es: "Cuaderno de investigación",
      pt: "Caderno de investigação",
    },
  },
  {
    page_id: "achat",
    href: "/achat",
    apres: "utilisateurs",
    labels: { fr: "Acheter", en: "Buy", es: "Comprar", pt: "Comprar" },
  },
];

/** Insère les pages ajoutées dans une liste de pages du menu, à leur place. */
export function avecPagesAjoutees<T extends { page_id: string; label: string; href: string }>(
  liste: T[],
  langue: Langue,
  fabrique: (p: { page_id: string; label: string; href: string }) => T,
): T[] {
  const sortie = [...liste];
  for (const p of PAGES_AJOUTEES) {
    let i = sortie.findIndex((x) => x.page_id === p.apres);
    if (i >= 0) i += 1;
    else if (p.sinonAvant) i = sortie.findIndex((x) => x.page_id === p.sinonAvant);
    if (i < 0) continue;
    sortie.splice(i, 0, fabrique({ page_id: p.page_id, label: p.labels[langue], href: p.href }));
  }
  return sortie;
}

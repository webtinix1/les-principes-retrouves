import type { Langue } from "@/payload/localisation";

/** Libellés des valeurs d'enum de la librairie (la valeur en base reste la référence). */

export const TOMES = { "tome-i": "Tome I", "tome-ii": "Tome II" } as const;
export type TomeId = keyof typeof TOMES;

/** Libellé d'un tome dans chaque langue du site. */
export const TOMES_PAR_LANGUE: Record<Langue, Record<TomeId, string>> = {
  fr: TOMES,
  en: { "tome-i": "Volume I", "tome-ii": "Volume II" },
  es: { "tome-i": "Tomo I", "tome-ii": "Tomo II" },
  pt: { "tome-i": "Tomo I", "tome-ii": "Tomo II" },
};

/** Tome désigné par un libellé, quelle qu'en soit la langue (« Tome I », « Volume I »…). */
export function tomeDeLibelle(libelle: string): TomeId | undefined {
  for (const libelles of Object.values(TOMES_PAR_LANGUE)) {
    const id = (Object.keys(libelles) as TomeId[]).find((k) => libelles[k] === libelle);
    if (id) return id;
  }
  return undefined;
}

export const STATUT_COMMANDE_OUVRAGE = {
  en_attente_paiement: "En attente de paiement",
  payee: "Payée",
  en_impression: "En impression",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
  remboursee: "Remboursée",
} as const;
export type StatutCommandeOuvrage = keyof typeof STATUT_COMMANDE_OUVRAGE;

export const STATUT_PAIEMENT = {
  initie: "Initié",
  accepte: "Accepté",
  refuse: "Refusé",
  rembourse: "Remboursé",
} as const;

export const STATUT_RECLAMATION = {
  nouvelle: "Nouvelle",
  en_cours: "En cours de traitement",
  resolue: "Résolue",
} as const;

export const STATUT_VENTE = {
  payee: "Payée",
  echouee: "Échouée",
  abandonnee: "Abandonnée",
} as const;

export const options = (table: Record<string, string>) =>
  Object.entries(table).map(([value, label]) => ({ value, label }));

/** Désignation de l'auteur, exacte, imposée par la fiche technique. */
export const AUTEUR_DESIGNATION =
  "Gaudéric MAMBOU — Juriste, Chercheur indépendant en épistémologie juridique";

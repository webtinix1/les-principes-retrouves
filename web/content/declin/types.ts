import type { Langue } from "@/lib/i18n";

/** Bloc de l’article : même gabarit pour toutes les langues, seul le texte change. */
export type BlocDeclin =
  | { type: "p" | "h2" | "h3" | "these" | "cascade"; texte: string }
  | { type: "liste"; items: string[] };

/** Contenu complet de la page /declin dans une langue. */
export type ContenuDeclin = {
  /** Métadonnées (balises title et description). */
  titre: string;
  description: string;
  /** Barre de navigation et pied de page. */
  libelleNavigation: string;
  retourFronton: string;
  badge: string;
  lienPdf: string;
  lienRetour: string;
  lienOuvrage: string;
  /** En-tête. */
  surtitre: string;
  titreH1: string;
  sousTitre: string;
  auteurPar: string;
  auteurNom: string;
  auteurFonction: string;
  lieuDate: string;
  /** Corps de l’article, dans l’ordre. */
  blocs: BlocDeclin[];
  titreNotes: string;
  /** Notes numérotées 1, 2, 3… dans l’ordre. */
  notes: string[];
};

export type ContenusDeclin = Record<Langue, ContenuDeclin>;

export const p = (texte: string): BlocDeclin => ({ type: "p", texte });
export const h2 = (texte: string): BlocDeclin => ({ type: "h2", texte });
export const h3 = (texte: string): BlocDeclin => ({ type: "h3", texte });
export const these = (texte: string): BlocDeclin => ({ type: "these", texte });
export const cascade = (texte: string): BlocDeclin => ({ type: "cascade", texte });
export const liste = (items: string[]): BlocDeclin => ({ type: "liste", items });

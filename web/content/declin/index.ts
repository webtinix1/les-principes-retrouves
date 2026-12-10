import type { Langue } from "@/lib/i18n";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { pt } from "./pt";
import type { ContenuDeclin } from "./types";

const CONTENUS: Record<Langue, ContenuDeclin> = { fr, en, es, pt };

/** Texte intégral de la page /declin dans la langue demandée. */
export function contenuDeclin(langue: Langue): ContenuDeclin {
  return CONTENUS[langue];
}

export type { BlocDeclin, ContenuDeclin } from "./types";

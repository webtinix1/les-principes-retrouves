import type { Langue } from "@/payload/localisation";

/**
 * Choix d'un texte écrit en dur dans le JSX selon la langue de la route.
 * Les textes éditables passent par Payload (`getTextes`) ; celui-ci sert aux
 * pages de recherche dont le texte vit dans le code.
 *   const c = choisir(langue);  c("français", "English", "español", "português")
 */
export function choisir(langue: Langue) {
  return (fr: string, en: string, es: string, pt: string): string => ({ fr, en, es, pt })[langue];
}

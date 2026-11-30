"use client";

import { useParams } from "next/navigation";
import { estLangue, LANGUE_DEFAUT, type Langue } from "@/lib/i18n";

/** Langue de la page, pour les composants client (segment `[lang]` de l'adresse). */
export function useLangue(): Langue {
  const { lang } = useParams<{ lang?: string }>();
  return estLangue(lang) ? lang : LANGUE_DEFAUT;
}

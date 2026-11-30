"use client";

import { usePathname } from "next/navigation";
import {
  cheminLangue,
  COOKIE_LANGUE,
  DUREE_COOKIE_LANGUE,
  LANGUES,
  LIBELLE_LANGUE,
  separerLangue,
  type Langue,
} from "@/lib/i18n";

/** Enregistre la langue choisie (cookie d'un an), lu ensuite par `proxy.ts`. */
function memoriserLangue(l: Langue) {
  document.cookie = `${COOKIE_LANGUE}=${l}; Max-Age=${DUREE_COOKIE_LANGUE}; Path=/; SameSite=Lax`;
}

/**
 * Sélecteur de langue « FR · EN · ES » de l'en-tête : chaque lien mène à la
 * même page dans l'autre langue et mémorise le choix dans le cookie `langue`
 * (un an), que `proxy.ts` lit avant la langue du navigateur.
 */
export function SelecteurLangue({ langue, aria }: { langue: Langue; aria: string }) {
  const { chemin } = separerLangue(usePathname());
  return (
    <div className="langues" role="group" aria-label={aria}>
      {LANGUES.map((l, i) => (
        <span key={l} className="langue-item">
          {i > 0 && <span className="langue-sep" aria-hidden="true">·</span>}
          {/* Lien classique : changer de langue change la mise en page racine ([lang]),
              ce que la navigation interne de Next ne fait pas ; la page est rechargée. */}
          <a
            href={cheminLangue(l, chemin)}
            lang={l}
            hrefLang={l}
            title={LIBELLE_LANGUE[l].nom}
            aria-label={LIBELLE_LANGUE[l].nom}
            aria-current={l === langue ? "true" : undefined}
            onClick={() => memoriserLangue(l)}
          >
            {LIBELLE_LANGUE[l].court}
          </a>
        </span>
      ))}
    </div>
  );
}

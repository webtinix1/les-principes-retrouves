"use client";

import { useId, useRef, useState } from "react";

/**
 * Recherche dans les dix rubriques de la page Concepts (maître V16, script
 * « v16-concept-filter »). Filtre côté client : une rubrique (`section#rubrique-n`
 * de la page) reste visible si son texte contient la saisie, sans tenir compte
 * de la casse. Les textes des rubriques ne sont jamais modifiés ; la recherche
 * n'agit que sur la page qui contient ce composant.
 */

export type LibellesRecherche = {
  aria: string;
  label: string;
  placeholder: string;
  effacer: string;
  /** Message sans saisie. */
  tous: string;
  /** Message avec saisie : {n}, {total} et {q} sont remplacés. */
  resultat: string;
};

export function ConceptsRecherche({ libelles, langue }: { libelles: LibellesRecherche; langue: string }) {
  const id = useId();
  const racine = useRef<HTMLDivElement>(null);
  const [saisie, setSaisie] = useState("");
  const [message, setMessage] = useState(libelles.tous);

  function filtrer(valeur: string) {
    setSaisie(valeur);
    const page = racine.current?.closest("section.page") ?? document;
    const sections = Array.from(page.querySelectorAll<HTMLElement>('section[id^="rubrique-"]'));
    const q = valeur.trim().toLocaleLowerCase(langue);
    let visibles = 0;
    for (const s of sections) {
      const ok = !q || (s.textContent ?? "").toLocaleLowerCase(langue).includes(q);
      s.classList.toggle("v16-filter-hidden", !ok);
      if (ok) visibles++;
    }
    setMessage(
      q
        ? libelles.resultat
            .replace("{n}", String(visibles))
            .replace("{total}", String(sections.length))
            .replace("{q}", () => valeur.trim())
        : libelles.tous,
    );
  }

  return (
    <div ref={racine} className="v16-concept-tools" role="search" aria-label={libelles.aria}>
      <label htmlFor={id}>{libelles.label}</label>
      <div className="v16-search-row">
        <input
          id={id}
          type="search"
          autoComplete="off"
          placeholder={libelles.placeholder}
          value={saisie}
          onChange={(e) => filtrer(e.target.value)}
        />
        <button
          type="button"
          onClick={() => {
            filtrer("");
            document.getElementById(id)?.focus();
          }}
        >
          {libelles.effacer}
        </button>
      </div>
      <p className="v16-search-feedback" aria-live="polite">
        {message}
      </p>
    </div>
  );
}

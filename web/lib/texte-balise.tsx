import type { ReactNode } from "react";

/**
 * Mise en forme légère des textes courts éditables : *italique* et **gras**
 * entre astérisques. Tout le reste est rendu tel quel (jamais de HTML saisi).
 */
export function balisage(texte: string): ReactNode[] {
  return texte.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((morceau, i) => {
    if (morceau.length > 4 && morceau.startsWith("**") && morceau.endsWith("**")) {
      return <strong key={i}>{morceau.slice(2, -2)}</strong>;
    }
    if (morceau.length > 2 && morceau.startsWith("*") && morceau.endsWith("*")) {
      return <em key={i}>{morceau.slice(1, -1)}</em>;
    }
    return morceau;
  });
}

/**
 * Texte d'une entrée de liste : paragraphes séparés par une ligne vide ; un
 * paragraphe dont toutes les lignes commencent par « - » devient une liste à puces.
 */
export function Paragraphes({ texte }: { texte: string }) {
  return (
    <>
      {texte
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p, i) => {
          const lignes = p.split("\n").map((l) => l.trim()).filter(Boolean);
          if (lignes.length > 0 && lignes.every((l) => l.startsWith("- "))) {
            return (
              <ul key={i}>
                {lignes.map((l, j) => (
                  <li key={j}>{balisage(l.slice(2))}</li>
                ))}
              </ul>
            );
          }
          return <p key={i}>{balisage(p)}</p>;
        })}
    </>
  );
}

/**
 * Cartes `.card` du prototype maître V16 (pages Laboratoire, Concepts,
 * Transmission) : surtitre doré facultatif, titre, paragraphes. Les données
 * viennent des listes éditables du registre (`getListe`).
 */

import type { ReactNode } from "react";

type Valeur = string | string[] | undefined;

export type CarteV16 = Record<string, string | string[]>;

const texte = (v: Valeur) => (Array.isArray(v) ? v.join(" ") : (v ?? "")).trim();
const lignes = (v: Valeur) => (Array.isArray(v) ? v : v ? [v] : []).filter((l) => l.trim());

/** Une carte. Une ancre (`ancre`) devient son `id` : liens `/concepts#maat`. */
export function Carte({ carte, pied, id }: { carte: CarteV16; pied?: ReactNode; id?: string }) {
  const ancre = texte(carte.ancre);
  const tag = texte(carte.tag);
  return (
    <article className="card" id={ancre || id || undefined}>
      {tag ? <div className="tag">{tag}</div> : null}
      <h3>{texte(carte.titre)}</h3>
      {lignes(carte.paragraphes).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {pied}
    </article>
  );
}

/**
 * Grille `.grid` de cartes. `pieds` ajoute un contenu (lien, bouton…) sous le
 * texte de la carte de même rang, sans changer les données éditables.
 */
export function GrilleCartes({
  cartes,
  pieds,
  ids,
}: {
  cartes: CarteV16[];
  pieds?: Record<number, ReactNode>;
  ids?: Record<number, string>;
}) {
  return (
    <div className="grid">
      {cartes.map((c, i) => (
        <Carte key={i} carte={c} pied={pieds?.[i]} id={ids?.[i]} />
      ))}
    </div>
  );
}

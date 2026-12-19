import { Fragment } from "react";
import Link from "@/components/lien";
import type { BlocLecture, TexteLecture } from "@/content/lectures";

/**
 * Rendu des textes des tomes selon le prototype maître V16 : intertitres
 * `p.source-heading`, paragraphes `p.source-paragraph`. Composant pur (sans
 * accès aux données) : utilisé par le lecteur client de /ouvrage et par les
 * pages /ouvrage/<tome>/<texte>. Le texte lui-même n'est jamais modifié.
 */

/** « a≠b » : le signe ≠ porte son libellé pour les lecteurs d'écran, comme dans le prototype. */
function AvecDifferent({ x }: { x: string }) {
  if (!x.includes("≠")) return <>{x}</>;
  return (
    <>
      {x.split("≠").map((morceau, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <span aria-label="différent de" className="neq">
              ≠
            </span>
          )}
          {morceau}
        </Fragment>
      ))}
    </>
  );
}

function Bloc({ bloc, niveau }: { bloc: BlocLecture; niveau: number }) {
  switch (bloc.t) {
    case "h":
      // Intertitre : élément <p> du prototype, annoncé comme titre aux lecteurs d'écran.
      return (
        <p className="source-heading" id={bloc.id} role="heading" aria-level={niveau}>
          {bloc.x}
        </p>
      );
    case "f":
      return (
        <p className="source-paragraph">
          <AvecDifferent x={bloc.x} />
        </p>
      );
    case "ol":
    case "ul": {
      const Liste = bloc.t;
      return (
        <Liste className="source-paragraph">
          {bloc.items.map((item, i) => (
            <li key={i}>
              <AvecDifferent x={item} />
            </li>
          ))}
        </Liste>
      );
    }
    case "cite":
      return (
        <blockquote className="source-paragraph">
          «&#8239;{bloc.x}&#8239;»{bloc.source && <> — {bloc.source}</>}
        </blockquote>
      );
    case "note":
      return <p className="source-paragraph note">{bloc.x}</p>;
    default:
      return (
        <p className="source-paragraph">
          <AvecDifferent x={bloc.x} />
        </p>
      );
  }
}

/** Lecture intégrale d'un texte (corps de `.full-reading-body`). */
export function CorpsLecture({ texte, niveau = 2 }: { texte: TexteLecture; niveau?: number }) {
  return (
    <>
      {texte.exergue && (
        <p className="source-paragraph">
          «&#8239;{texte.exergue}&#8239;»{texte.exergue_source && <> — {texte.exergue_source}</>}
        </p>
      )}
      {texte.blocs.map((bloc, i) => (
        <Bloc key={i} bloc={bloc} niveau={niveau} />
      ))}
    </>
  );
}

/** Textes de l'encart de coupure (Site › Lecture des tomes). */
export type LibellesSuite = {
  titre: string;
  texte: string;
  connexion: string;
  mention: string;
  /** Phrase sur l’espace abonné, avant le lien de connexion (facultative). */
  service?: string;
};

/**
 * Encart de coupure, sous la partie publique d'un texte dont la suite est
 * réservée à l'édition intégrale. Il ne contient aucun texte réservé : celui-ci
 * n'est jamais envoyé au navigateur. Renvoi vers la connexion de l'Espace utilisateurs.
 */
export function SuiteReservee({ libelles }: { libelles: LibellesSuite }) {
  return (
    <aside className="suite-reservee" aria-label={libelles.titre}>
      <h2 className="titre-h3">{libelles.titre}</h2>
      <p>{libelles.texte}</p>
      {libelles.service && <p>{libelles.service}</p>}
      <p>
        <Link href="/espace-utilisateurs?panneau=connexion">{libelles.connexion}</Link>
      </p>
      <p className="note">{libelles.mention}</p>
    </aside>
  );
}

/** Libellés du lien vers le texte intégral gratuit en PDF (Tome II). */
export type LibellesPdf = { lien: string; langue: string; titre: string; texte: string };

/** Lien bien visible « Lire le texte intégral (PDF) » ; le PDF reste en français (mention de langue). */
export function LienPdfIntegral({ href, libelles }: { href: string; libelles: LibellesPdf }) {
  return (
    <p className="lecture-pdf">
      <a className="lecture-pdf-lien" href={href} target="_blank" rel="noopener noreferrer">
        {libelles.lien}
      </a>
      {libelles.langue && <small className="lecture-pdf-langue"> {libelles.langue}</small>}
    </p>
  );
}

/**
 * Encart de coupure des textes du Tome II : leur texte intégral est gratuit en
 * PDF, il n'y a donc plus de suite réservée ; même allure que l'encart de coupure.
 */
export function InvitationPdf({ href, libelles }: { href: string; libelles: LibellesPdf }) {
  return (
    <aside className="suite-reservee" aria-label={libelles.titre}>
      <h2 className="titre-h3">{libelles.titre}</h2>
      <p>{libelles.texte}</p>
      <LienPdfIntegral href={href} libelles={libelles} />
    </aside>
  );
}

/** Extrait d'un texte (`article.excerpt.interactive-excerpt` du prototype). */
export function ExtraitTexte({
  texte,
  style,
  libelle,
}: {
  texte: TexteLecture;
  style?: React.CSSProperties;
  /** Libellé sous le titre (« Extrait de présentation »). */
  libelle?: string;
}) {
  return (
    <article className="excerpt interactive-excerpt" style={style}>
      <div className="tag">{texte.etiquette ?? ""}</div>
      <h3>{texte.titre}</h3>
      {libelle && <span className="reading-label">{libelle}</span>}
      {texte.extrait && <p>{`« ${texte.extrait} »`}</p>}
    </article>
  );
}

import Link from "@/components/lien";
import { contenuDeclin, type BlocDeclin } from "@/content/declin";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import "@/components/pages/declin-article.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

/** PDF de référence de l’article (français ; servi tel quel depuis public/docs, quelle que soit la langue). */
const DECLIN_PDF = "/docs/le-declin-annonce-de-l-occident.pdf";

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const { titre, description } = contenuDeclin(langue);
  return pageMetadata({ title: titre, description, path: "/declin", langue });
}

/** Bloc de l’article (même gabarit pour toutes les langues). */
function Bloc({ bloc }: { bloc: BlocDeclin }) {
  switch (bloc.type) {
    case "h2":
      return <h2>{bloc.texte}</h2>;
    case "h3":
      return <h3>{bloc.texte}</h3>;
    case "these":
      return (
        <p className="v90-thesis-line">
          <strong>{bloc.texte}</strong>
        </p>
      );
    case "cascade":
      return <p className="v90-cascade">{bloc.texte}</p>;
    case "liste":
      return (
        <ol className="v90-article-list">
          {bloc.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
    default:
      return <p>{bloc.texte}</p>;
  }
}

/** Le déclin annoncé de l’Occident — article intégral. */
export default async function DeclinPage({ params }: Props) {
  const langue = await langueDe(params);
  const c = contenuDeclin(langue);
  return (
    <section className="page fade declin-article-page" id="page-declin">
      <nav aria-label={c.libelleNavigation} className="v76-topbar">
        <div className="v76-topbar-inner">
          <Link className="v76-back-link" href="/">
            {c.retourFronton} · Les Principes Retrouvés
          </Link>
          <span className="v76-doc-badge">{c.badge}</span>
        </div>
      </nav>
      <header className="v76-article-hero">
        <div className="v76-hero-inner">
          <span className="v76-eyebrow">{c.surtitre}</span>
          <h1 className="v76-article-title">{c.titreH1}</h1>
          <p className="v76-article-subtitle">{c.sousTitre}</p>
          <div className="v76-author-meta">
            <span>
              {c.auteurPar} <strong>{c.auteurNom}</strong> · {c.auteurFonction}
            </span>
            <span>{c.lieuDate}</span>
          </div>
        </div>
      </header>
      <main className="v76-article-body">
        {c.blocs.map((bloc, i) => (
          <Bloc key={i} bloc={bloc} />
        ))}
        <h2 className="v90-notes-title">{c.titreNotes}</h2>
        <ol className="v90-notes-list">
          {c.notes.map((note, i) => (
            <li key={i} value={i + 1}>
              {note}
            </li>
          ))}
        </ol>
      </main>
      <div className="declin-return">
        <a href={DECLIN_PDF} target="_blank" rel="noopener">
          {c.lienPdf}
        </a>
        <Link href="/">{c.lienRetour}</Link>
        <Link href="/ouvrage">{c.lienOuvrage}</Link>
      </div>
    </section>
  );
}

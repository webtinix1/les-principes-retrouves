import Link from "@/components/lien";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import "@/components/pages/recherche.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

const TITRE = "Le Carnet de recherche";
const DESCRIPTION =
  "Un espace distinct du Blog, consacré au cheminement de la recherche, aux observations, aux questions ouvertes et aux pistes d’approfondissement.";

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  return pageMetadata({ title: TITRE, description: DESCRIPTION, path: "/carnet", langue });
}

/** Le Carnet de recherche, distinct du Blog. */
export default async function CarnetPage({ params }: Props) {
  await langueDe(params);
  return (
    <section className="page fade" id="page-carnet">
      <div className="blog-hero">
        <div className="v25-overline">TRAVAUX · NOTES · PISTES DE RECHERCHE</div>
        <h1>Le Carnet de recherche</h1>
        <p>
          Un espace distinct du Blog, consacré au cheminement de la recherche, aux observations, aux questions ouvertes
          et aux pistes d’approfondissement.
        </p>
      </div>
      <div className="blog-wrap">
        <div className="blog-notice">
          <strong>Statut des contenus :</strong> les éléments du Carnet sont des notes de recherche. Ils ne constituent
          pas automatiquement des articles publiés, des conclusions acquises ou des positions définitives des Principes
          Retrouvés.
        </div>
        <section aria-labelledby="carnet-purpose-title" className="blog-panel">
          <h2 id="carnet-purpose-title">Fonction du Carnet</h2>
          <p>
            Le Carnet conserve la trace des questions en cours, des observations, des hypothèses à instruire et des
            matériaux à confronter. Il rend visible le travail de recherche sans confondre exploration et publication.
          </p>
          <div className="carnet-grid">
            <article className="carnet-card">
              <span className="blog-meta">01 · EXPLORATION</span>
              <h3>Questions ouvertes</h3>
              <p>Problèmes identifiés et interrogations qui appellent un examen complémentaire.</p>
            </article>
            <article className="carnet-card">
              <span className="blog-meta">02 · MATÉRIAUX</span>
              <h3>Corpus et observations</h3>
              <p>Sources, références et observations à vérifier, comparer ou contextualiser.</p>
            </article>
            <article className="carnet-card">
              <span className="blog-meta">03 · ÉLABORATION</span>
              <h3>Hypothèses de travail</h3>
              <p>Pistes interprétatives et constructions provisoires soumises à la discussion et à la vérification.</p>
            </article>
          </div>
          <div className="blog-empty">
            Les premières notes seront ajoutées après leur sélection et leur classement. Aucune note de démonstration
            n’est inventée.
          </div>
        </section>
        <p className="blog-return-note">
          Les textes retenus et stabilisés pour diffusion rejoindront le{" "}
          <Link className="text-link" href="/blog">
            Blog
          </Link>{" "}
          après validation éditoriale.
        </p>
      </div>
    </section>
  );
}

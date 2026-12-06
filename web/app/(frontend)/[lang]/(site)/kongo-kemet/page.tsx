import Link from "@/components/lien";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import "@/components/pages/recherche.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

const TITRE = "Kongo–Kemet";
const DESCRIPTION =
  "La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne marque pas le commencement de l’histoire humaine et matérielle de cet espace.";

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  return pageMetadata({ title: TITRE, description: DESCRIPTION, path: "/kongo-kemet", langue });
}

/** Kongo–Kemet — locus historique et civilisationnel. */
export default async function KongoKemetPage({ params }: Props) {
  await langueDe(params);
  return (
    <section className="page fade" id="page-kongo-kemet">
      <div className="research-hero">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="v47-maat-emblem"
            src="/v16/embleme-maat.webp"
            alt="Emblème de Maât : plume centrale et ailes dorées déployées"
            width={1600}
            height={892}
            loading="lazy"
          />
          <div className="eyebrow">Locus historique et civilisationnel</div>
          <h1>KONGO–KEMET</h1>
          <p className="kongo-hook">
            <strong>LE XIVe SIÈCLE DATE UN ROYAUME. IL NE DATE PAS LA NAISSANCE DE L’ESPACE KONGO.</strong>
          </p>
          <p>
            La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne
            marque pas le commencement de l’histoire humaine et matérielle de cet espace.
          </p>
          <p>Reconstruction d’une hypothèse de soubassement civilisationnel</p>
        </div>
      </div>
      <div className="research-body">
        <section className="research-section">
          <h2>1. L’hypothèse directrice</h2>
          <p>
            L’espace civilisationnel Kongo est envisagé comme un soubassement civilisationnel possible dans la
            reconstruction des foyers kémitiques de Thèbes, de Memphis et d’Alexandrie.
          </p>
          <div className="research-note">
            Cette hypothèse est audacieuse et doit être instruite, non neutralisée ni présentée comme déjà démontrée. Le
            programme vise à rechercher, établir, comparer et reconstruire les structures, les invariants éventuels, les
            configurations, les traces et les trajectoires qui pourraient étayer, préciser, transformer ou réfuter cette
            proposition.
          </div>
        </section>
        <section className="research-section">
          <h2>2. Les questions centrales</h2>
          <ul className="research-list">
            <li>
              Que signifie précisément « soubassement » : substrat, antériorité, relation structurale, circulation,
              transmission, continuité, ou une combinaison de ces dimensions ?
            </li>
            <li>Quelles chronologies sont impliquées et lesquelles sont documentées ?</li>
            <li>
              Quelles données matérielles, linguistiques, symboliques, historiques ou organisationnelles peuvent être
              mobilisées ?
            </li>
            <li>Quels mécanismes de transmission ou de transformation peuvent être établis ?</li>
            <li>Quelles propositions sont susceptibles d’être vérifiées, révisées ou réfutées ?</li>
          </ul>
        </section>
        <section className="research-section">
          <h2>3. Le corpus à constituer</h2>
          <div className="research-cards">
            <article className="research-card">
              <h3>Archéologie et matérialité</h3>
              <p>
                Sites, vestiges datés, objets, matériaux, techniques, morphologies, contextes de découverte, données
                stratigraphiques et archéométriques lorsqu’elles existent.
              </p>
            </article>
            <article className="research-card">
              <h3>Structures et invariants</h3>
              <p>
                Morphologies architecturales, organisation de l’espace, relations entre espace, fonction, symbolisme,
                autorité et production, selon les sources disponibles.
              </p>
            </article>
            <article className="research-card">
              <h3>Linguistique et systèmes symboliques</h3>
              <p>
                Corpus linguistiques, structures sémantiques, lexèmes, morphologie, phonologie, inscriptions, motifs et
                supports étudiés dans leur contexte.
              </p>
            </article>
            <article className="research-card">
              <h3>Histoire et trajectoires</h3>
              <p>
                Chronologies locales et interrégionales, réseaux, routes, déplacements, échanges, médiations et critique
                de provenance des sources.
              </p>
            </article>
            <article className="research-card">
              <h3>Configurations civilisationnelles</h3>
              <p>
                Institutions, formes d’autorité, modes de production, cosmologies et relations entre ordre, société et
                environnement.
              </p>
            </article>
          </div>
        </section>
        <section className="research-section">
          <h2>4. La matrice de distinction</h2>
          <p>
            La comparaison doit éviter de transformer une similitude en preuve d’origine commune. Chaque notion possède
            un statut distinct :
          </p>
          <div className="distinction-grid">
            <div className="distinction">
              <strong>Ressemblance</strong>
              <br />
              Observation de similitudes, sans implication automatique d’une origine commune.
            </div>
            <div className="distinction">
              <strong>Invariant</strong>
              <br />
              Structure récurrente définie par des critères explicites ; son origine demeure à établir.
            </div>
            <div className="distinction">
              <strong>Convergence</strong>
              <br />
              Émergence comparable pouvant avoir des causes indépendantes.
            </div>
            <div className="distinction">
              <strong>Circulation</strong>
              <br />
              Déplacement ou échange documenté ou étayé par des indices spécifiques.
            </div>
            <div className="distinction">
              <strong>Transmission</strong>
              <br />
              Mécanisme et trajectoire de transfert à établir.
            </div>
            <div className="distinction">
              <strong>Continuité</strong>
              <br />
              Relation diachronique à documenter.
            </div>
            <div className="distinction">
              <strong>Filiation</strong>
              <br />
              Relation historique précise nécessitant des preuves spécifiques.
            </div>
          </div>
        </section>
        <section className="research-section">
          <h2>5. Le protocole comparatif</h2>
          <p>
            Chaque comparaison doit faire l’objet d’une fiche qui précise la proposition, les sites et corpus, la
            datation, le contexte, l’observation, les critères de comparaison, les hypothèses concurrentes, le niveau de
            confiance, les lacunes, les limites de conclusion, les sources et la prochaine vérification.
          </p>
          <p>
            La comparaison doit toujours distinguer ce que l’observation permet de dire de ce qu’elle ne permet pas
            encore de conclure.
          </p>
        </section>
        <section className="research-section">
          <h2>6. L’articulation avec Maât–Σ</h2>
          <p>
            Le programme explore les possibilités d’articulation entre l’étude des configurations civilisationnelles, la
            reconstruction des principes et la matrice Maât–Σ, sans imposer celle-ci comme grille qui prédétermine les
            résultats.
          </p>
          <p>
            La Chaîne Reconstructive de la Genèse de l’Intelligibilité pourrait fournir un protocole de remontée des
            manifestations vers les relations et les principes. Son rôle dans ce programme doit être explicité et
            évalué, et non simplement affirmé.
          </p>
        </section>
        <section className="research-section">
          <h2>7. Les phases du programme</h2>
          <ol className="research-list">
            <li>
              <strong>Définition :</strong> stabiliser l’hypothèse, les termes, les chronologies, les sites et les
              corpus.
            </li>
            <li>
              <strong>Constitution du corpus :</strong> inventorier les sources, les sites, les collections et les
              expertises nécessaires.
            </li>
            <li>
              <strong>Comparaison :</strong> construire les fiches, tester les hypothèses alternatives et documenter les
              convergences, divergences et lacunes.
            </li>
            <li>
              <strong>Reconstruction :</strong> identifier les structures et principes candidats, puis soumettre les
              interprétations à la critique spécialisée.
            </li>
            <li>
              <strong>Publication :</strong> produire dossiers, articles, communications, cartographies documentaires et
              synthèses révisables.
            </li>
          </ol>
        </section>
        <section className="research-section">
          <h2>8. Portée et exigence de preuve</h2>
          <p>
            L’ambition n’est pas neutralisée ; elle est rendue examinable. Les données doivent être documentées et leur
            provenance rendue visible. Les lacunes et controverses doivent être exposées. L’hypothèse initiale doit
            rester distincte des résultats acquis et pouvoir être précisée, transformée ou partiellement rejetée en
            fonction des résultats.
          </p>
          <p>
            Les rapprochements phonétiques ou symboliques isolés ne constituent pas, à eux seuls, des preuves de
            filiation.
          </p>
        </section>
        <div className="campaign-actions">
          <Link className="btn" href="/">
            Retour au Fronton
          </Link>
          <Link className="btn secondary" href="/transmission">
            Transmission
          </Link>
        </div>
      </div>
    </section>
  );
}

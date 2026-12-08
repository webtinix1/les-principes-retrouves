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
          <p>Thèse directrice et reconstruction des articulations historiques et civilisationnelles Kongo–Kemet</p>
        </div>
      </div>
      <div className="research-body">
        <section className="research-section">
          <h2>1. La thèse directrice</h2>
          <p>
            L’espace historique Kongo possède une profondeur humaine, culturelle et civilisationnelle plurimillénaire, antérieure à la formation politique du Royaume du Kongo. Cette profondeur constitue le point de départ de la reconstruction des articulations civilisationnelles entre les matrices historiques et culturelles de l’espace Kongo et les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie.
          </p>
          <div className="research-note">
            Le programme assume cette perspective de reconstruction civilisationnelle. Il en établit les articulations par l’étude des structures, des invariants, des configurations, des traces, des chronologies et des trajectoires. La distinction entre profondeur historique établie, relations documentées et interprétations reconstruites demeure une exigence de méthode ; elle ne doit pas devenir un principe d’effacement de la thèse.
          </div>
        </section>
        <section className="research-section">
          <h2>2. Les questions centrales de la reconstruction</h2>
          <p>
            La thèse directrice étant posée, le travail porte sur l’établissement différencié de ses articulations historiques et civilisationnelles. Il s’agit de préciser les dimensions du soubassement étudié — substrat, antériorité, relation structurale, circulation, transmission et continuité — et d’en restituer les configurations sans confondre leurs statuts.
          </p>
          <ul className="research-list">
            <li>Quelles chronologies locales et interrégionales permettent de situer les configurations étudiées ?</li>
            <li>Quelles données matérielles, linguistiques, symboliques, historiques ou organisationnelles éclairent chacune de ces configurations ?</li>
            <li>Quels mécanismes de circulation, de transmission, de transformation ou de continuité ressortent des corpus et des contextes documentés ?</li>
            <li>Quelles relations sont établies, lesquelles relèvent d’une reconstruction argumentée et lesquelles exigent encore des matériaux spécifiques ?</li>
            <li>Quelles interprétations concurrentes doivent être confrontées afin de préciser la portée de chaque résultat ?</li>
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
          <h2>6. L’articulation avec Maât–Σ et la méthode reconstructive</h2>
          <p>
            La matrice Maât–Σ constitue le fondement épistémologique de cette entreprise de reconstruction. Maât désigne le principe d’intelligibilité au niveau principiel ; Σ en constitue la formalisation structurelle contemporaine. Cette matrice fournit le principe à partir duquel les structures, les relations et les transformations civilisationnelles sont examinées. Elle ne préjuge pas des résultats particuliers : elle rend possible leur mise en relation et leur intelligibilité.
          </p>
          <p>
            La Chaîne Reconstructive de la Genèse de l’Intelligibilité constitue l’instrument méthodologique de cette recherche. Elle organise la remontée des manifestations observables vers les relations, les médiations et les principes qui structurent les configurations étudiées. Elle permet de confronter les données, de restituer les articulations et de ne pas réduire la reconstruction à la juxtaposition de ressemblances.
          </p>
          <p>
            La pyramide Maât–Σ, la Chaîne Reconstructive et la Méthode M conservent leurs fonctions distinctes : architecture préalable d’intelligibilité, genèse des opérations de connaissance et mouvement de reconstruction à partir du savoir constitué. Leur articulation donne au programme son assise épistémologique et méthodologique.
          </p>
        </section>
        <section className="research-section">
          <h2>7. Les phases du programme</h2>
          <ol className="research-list">
            <li>
              <strong>Définition :</strong> préciser les propositions particulières, les termes opératoires, les chronologies, les sites et les corpus à partir de la thèse directrice.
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
            L’ambition civilisationnelle et la thèse directrice du programme sont pleinement assumées. Les données mobilisées doivent être documentées et leur provenance rendue visible ; les chronologies, les continuités et les articulations particulières sont établies à partir des corpus, des contextes et des méthodes appropriés. La critique des sources sert à consolider la reconstruction et à préciser la portée des résultats ; elle ne transforme pas les limites d’un corpus particulier en réserve générale sur l’ensemble du programme.
          </p>
          <p>
            Une ressemblance n’est pas encore une filiation ; une contemporanéité n’est pas une preuve de contact ; une lacune documentaire n’est pas une preuve d’absence. Cette règle porte sur l’établissement des relations historiques particulières : elle organise la démonstration, sans suspendre la thèse directrice.
          </p>
          <p>
            Les rapprochements phonétiques ou symboliques isolés ne constituent pas, à eux seuls, des preuves de filiation. Toute proposition de transmission ou de continuité doit être étayée par des indices convergents, replacés dans leurs contextes chronologiques, linguistiques, matériels et historiques.
          </p>
        </section>
        <section className="research-section">
          <h2>9. Hiérarchie des niveaux de démonstration</h2>
          <p>
            Le programme distingue constamment quatre niveaux complémentaires : les faits et observations documentés ; les comparaisons fonctionnelles fondées sur des critères explicites ; les reconstructions de structures et d’articulations ; enfin, les propositions relatives aux mécanismes historiques de circulation, de transmission ou de filiation. Ces niveaux se répondent sans se confondre.
          </p>
          <p>
            La profondeur plurimillénaire de l’espace historique Kongo constitue le socle du programme. Les relations particulières entre cet espace et les foyers kémitiques sont étudiées à partir de leurs traces, de leurs chronologies et de leurs médiations. La démonstration progresse ainsi par établissement des articulations, sans réduire la thèse directrice à la somme provisoire des fiches déjà constituées.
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

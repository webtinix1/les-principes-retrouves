import Link from "@/components/lien";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import "@/components/pages/recherche.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

const TITRE = "Le déclin annoncé de l’Occident";
const DESCRIPTION =
  "Crise des fondements, épuisement des paradigmes et nécessité d’une reconstruction de l’intelligibilité. Le diagnostic examine les mécanismes par lesquels la différenciation cesse de reconstruire l’unité.";

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  return pageMetadata({ title: TITRE, description: DESCRIPTION, path: "/declin", langue });
}

/** Le déclin annoncé de l’Occident — diagnostic civilisationnel. */
export default async function DeclinPage({ params }: Props) {
  await langueDe(params);
  return (
    <section className="page fade" id="page-declin">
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
          <div className="eyebrow">Diagnostic civilisationnel — Occident</div>
          <h1>LE DÉCLIN ANNONCÉ DE L’OCCIDENT</h1>
          <p>
            Crise des fondements, épuisement des paradigmes et nécessité d’une reconstruction de l’intelligibilité. Le
            diagnostic examine les mécanismes par lesquels la différenciation cesse de reconstruire l’unité.
          </p>
        </div>
      </div>
      <div className="research-body">
        <section className="research-section">
          <h2>1. Le diagnostic : décomposition ou dégradation organique</h2>
          <p>
            La différenciation qui cesse de reconstruire l’unité ne produit pas simplement de la fragmentation ; elle
            engage un processus de décomposition ou de dégradation organique susceptible d’affecter une société, une
            trajectoire historique ou une civilisation.
          </p>
          <p>
            La cascade suivante constitue une architecture théorique et diagnostique à éprouver et à préciser. Elle ne
            doit pas être présentée comme une loi empirique universelle sans démonstration comparative.
          </p>
          <div className="diagnostic-chain">
            <div className="diagnostic-step">
              <small>01</small>Différenciation
            </div>
            <div className="diagnostic-step">
              <small>02</small>Segmentation
            </div>
            <div className="diagnostic-step">
              <small>03</small>Fragmentation
            </div>
            <div className="diagnostic-step">
              <small>04</small>Désarticulation
            </div>
            <div className="diagnostic-step">
              <small>05</small>Perte de l’intelligibilité commune
            </div>
            <div className="diagnostic-step">
              <small>06</small>Désorientation
            </div>
            <div className="diagnostic-step">
              <small>07</small>Décomposition ou dégradation organique
            </div>
          </div>
        </section>
        <section className="research-section">
          <h2>2. Les dynamiques associées</h2>
          <div className="research-cards">
            <article className="research-card">
              <h3>Inertie</h3>
              <p>
                Maintien mécanique de dispositifs, de normes, de procédures ou de formes acquis, même lorsque leurs
                articulations génératrices ou leurs finalités deviennent insuffisamment intelligibles.
              </p>
            </article>
            <article className="research-card">
              <h3>Involution</h3>
              <p>
                Dynamique de fermeture, de repli ou de régression d’un système sur ses formes acquises, caractérisée par
                un affaiblissement de sa capacité à reconstruire, renouveler ou réarticuler ses principes.
              </p>
            </article>
          </div>
          <p>
            L’inertie et l’involution sont des dynamiques associées, susceptibles de caractériser ou d’aggraver la
            décomposition organique. Elles ne sont pas imposées comme deux étapes séquentielles universelles.
          </p>
        </section>
        <section className="research-section">
          <h2>3. L’amnésie opératoire : une hypothèse explicative distincte</h2>
          <p>
            L’amnésie opératoire désigne l’obscurcissement, l’ellipse ou la sous-représentation des opérations et
            médiations par lesquelles le phénomène est saisi, ses relations captées, son intelligibilité reconstruite et
            sa formalisation produite, tandis que le résultat, la forme, la procédure ou l’expression formalisée peut
            demeurer conservé.
          </p>
          <p>
            Une procédure demeure. Une norme demeure. Une théorie demeure. Une formule demeure. Mais la genèse, les
            médiations et les opérations qui ont rendu leur intelligibilité possible peuvent devenir obscures ou
            insuffisamment restituées.
          </p>
          <div className="research-note">
            Le résultat peut être conservé alors que le chemin reconstructif ne l’est plus nécessairement. Cette
            hypothèse doit être documentée et distinguée de l’abstraction légitime, de la compression pédagogique, de la
            spécialisation et de la perte effective de genèse.
          </div>
        </section>
        <section className="research-section">
          <h2>4. La Chaîne Reconstructive de la Genèse de l’Intelligibilité</h2>
          <p>
            La Chaîne Reconstructive de la Genèse de l’Intelligibilité est envisagée comme réponse méthodologique :
            reconstruire les médiations, les relations et les opérations nécessaires pour remonter vers les principes.
          </p>
          <p>
            Les moments à examiner comprennent le phénomène, la saisie, la capture des relations, l’interprétation, la
            détermination, la symbolisation et la formalisation. Leur ordre et leurs articulations doivent être
            confrontés au corpus doctrinal stabilisé ; ils ne sont pas fixés ici comme une séquence définitive.
          </p>
        </section>
        <section className="research-section">
          <h2>5. Conditions d’examen</h2>
          <ul className="research-list">
            <li>Identifier les médiations effectivement omises, effacées, simplifiées ou sous-représentées.</li>
            <li>Constituer des corpus historiques, institutionnels, scientifiques et méthodologiques.</li>
            <li>Distinguer mécanisme causal, symptôme et propriété de restitution du savoir.</li>
            <li>Établir des indicateurs et des critères de comparaison.</li>
            <li>Soumettre les propositions à des cas distincts, juridiques et non juridiques.</li>
          </ul>
          <p>
            Le diagnostic n’énonce pas une fatalité. Il ouvre une recherche sur les conditions de cohérence, de
            rectification et de reconstruction.
          </p>
        </section>
        <div className="campaign-actions">
          <Link className="btn" href="/">
            Retour au Fronton
          </Link>
          <Link className="btn secondary" href="/concepts">
            Consulter les concepts
          </Link>
        </div>
      </div>
    </section>
  );
}

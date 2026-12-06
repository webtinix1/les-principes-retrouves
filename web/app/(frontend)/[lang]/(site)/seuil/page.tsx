import Link from "@/components/lien";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import "@/components/pages/recherche.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

const TITRE = "Maât — Σ";
const DESCRIPTION = "Du principe d’intelligibilité à sa formalisation contemporaine.";

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  return pageMetadata({ title: TITRE, description: DESCRIPTION, path: "/seuil", langue });
}

/** Maât — Σ : du principe d’intelligibilité à sa formalisation contemporaine. */
export default async function SeuilPage({ params }: Props) {
  await langueDe(params);
  return (
    <section className="page fade" id="page-seuil">
      <div className="seuil-page">
        <div className="seuil-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="v46-seuil-emblem"
            src="/v16/embleme-maat.webp"
            alt="Emblème de Maât : plume centrale et ailes dorées déployées"
            width={1600}
            height={892}
            loading="lazy"
          />
          <div className="eyebrow">LE SEUIL — FONDEMENT PRINCIPIEL</div>
          <h1>Maât — Σ</h1>
          <p className="subtitle">Du principe d’intelligibilité à sa formalisation contemporaine</p>
        </div>
        <div className="wrap seuil-body">
          <div className="seuil-equation">
            <p>
              <strong>Maât</strong> : principe d’intelligibilité au niveau principiel ; elle engage l’ordre juste, la
              vérité, la rectitude, l’équilibre et la cohérence des relations.
            </p>
            <p>
              <strong>Σ</strong> : formalisation structurelle contemporaine de cette architecture comme Substratum
              Commun. Elle ne remplace pas Maât : elle en rend l’organisation conceptuellement examinable.
            </p>
          </div>
          <section className="seuil-doctrine">
            <h2>Maât : un principe qui engage l’ordre tout entier</h2>
            <p>
              Maât ne se réduit ni à une vertu individuelle, ni à une représentation décorative de l’Égypte ancienne, ni
              à un simple synonyme de la justice contemporaine. Dans les matériaux kémitiques, le terme articule
              plusieurs dimensions : vérité, justice, rectitude, équilibre et ordre. Ces dimensions se répondent : dire
              vrai, agir avec rectitude, exercer une responsabilité sans partialité et rétablir une relation compromise
              participent d’une même exigence de cohérence.
            </p>
            <p>
              La recherche des Principes Retrouvés mobilise cette matrice au niveau principiel : Maât permet
              d’interroger les conditions qui rendent un ordre intelligible, sa conservation et sa restauration. Σ en
              propose une formalisation contemporaine ; la distinction entre le principe et sa formalisation doit
              demeurer entière.
            </p>
          </section>
          <section className="seuil-doctrine">
            <h2>Deux témoins kémitiques : l’Oasien et Rekhmirê</h2>
            <div className="seuil-witness">
              <h3>L’Oasien : la parole qui réclame le redressement</h3>
              <p>
                Dans le récit connu sous le titre du <em>Paysan éloquent</em>, Khounânoup, homme venu de l’oasis,
                victime d’une spoliation, adresse au responsable Rensi des requêtes répétées. Sa parole ne demande pas
                seulement réparation d’un dommage particulier : elle rappelle à celui qui détient une charge que
                l’autorité doit faire prévaloir Maât, entendre la plainte et remettre les choses dans leur juste
                relation.
              </p>
              <p>
                Ce récit littéraire du Moyen Empire constitue un témoin majeur de la réflexion kémitique sur la justice,
                la parole, la responsabilité et le dysfonctionnement de l’autorité. Il ne s’agit pas d’y lire un code de
                procédure moderne, mais d’y reconnaître une mise en scène ancienne de l’exigence de rectification.
              </p>
            </div>
            <div className="seuil-witness">
              <h3>Rekhmirê : la charge comme responsabilité de Maât</h3>
              <p>
                Les instructions associées au vizir Rekhmirê, conservées dans sa tombe TT 100, exposent les devoirs
                attachés à l’exercice de la haute charge : impartialité, écoute du requérant, traitement des affaires
                selon leur nature et refus de la partialité. La règle de ne pas faire acception des personnes — proches
                ou inconnues, proches ou éloignées — donne une portée concrète à l’exigence de rectitude.
              </p>
              <p>
                La formule contemporaine « pratiquer Maât (Ir Maât) » employée dans le présent programme est une
                adaptation doctrinale, non une citation littérale de l’inscription. Elle désigne le passage du principe
                à sa mise en œuvre dans l’exercice d’une responsabilité.
              </p>
            </div>
          </section>
          <section className="seuil-doctrine">
            <h2>De la matrice principielle à la chaîne fonctionnelle</h2>
            <p>
              La reconstruction proposée distingue le principe, sa mise en pratique, l’attribution d’une charge et
              l’opération de redressement. Elle rend lisible le passage de l’exigence de Maât à la restauration de
              l’ordre atteint :
            </p>
            <div className="seuil-functional-chain">
              Maât <span>→</span> Ir Maât <span>→</span> Oupet <span>→</span> Serekh <span>→</span> Restauration de
              l’ordre
            </div>
            <ul className="seuil-definitions">
              <li>
                <strong>Maât</strong> : principe constitutif de l’ordre juste, de la vérité, de la rectitude et de la
                cohérence.
              </li>
              <li>
                <strong>Ir Maât</strong> : mise en pratique du principe.
              </li>
              <li>
                <strong>Oupet</strong> : mission ou charge fonctionnelle à laquelle se rattache une responsabilité.
              </li>
              <li>
                <strong>Serekh</strong> : fonction de prise en charge du tort et de redressement en vue de restaurer
                l’ordre atteint.
              </li>
            </ul>
            <p className="seuil-caveat">
              Cette chaîne est une reconstruction fonctionnelle contemporaine à partir de matériaux kémitiques. Elle ne
              prétend pas reproduire une formule antique unique ni attribuer aux institutions de Kemet les catégories
              d’une juridiction moderne.
            </p>
          </section>
          <section className="seuil-doctrine">
            <h2>Le principe et sa formalisation</h2>
            <p>
              La pyramide Maât–Σ représente l’Architecture Préalable d’Intelligibilité. Elle ne se confond ni avec la
              Chaîne Reconstructive de la Genèse de l’Intelligibilité, qui expose les moments de constitution du savoir,
              ni avec la Méthode M, qui intervient dans le mouvement de reconstruction.
            </p>
            <p>
              Le Seuil invite ainsi à considérer Maât comme principe, Σ comme formalisation structurelle contemporaine,
              et leur articulation comme objet d’examen scientifique, de discussion et de confrontation critique.
            </p>
          </section>
          <div className="seuil-actions">
            <Link className="btn" href="/note-epistemologique">
              Consulter la Note épistémologique
            </Link>
            <Link className="btn secondary" href="/declaration">
              Lire la Déclaration sur Maât
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import "./laboratoire.css";
import { GrilleCartes, type CarteV16 } from "@/components/carte-concept";
import { getListe, getTextes } from "@/lib/contenu";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";

type Props = { params: Promise<{ lang: string }> };

type Terme = { terme: string; texte: string };

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("laboratoire", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/laboratoire", langue });
}

/** Le Laboratoire — conforme à la maquette V13 du client. */
export default async function LaboratoirePage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, requetes, cascade, syllogismes, proactivites] = await Promise.all([
    getTextes("laboratoire", langue),
    getListe<CarteV16>("laboratoire.v16_requetes", langue),
    getListe<Terme>("laboratoire.v16_cascade_etapes", langue),
    getListe<CarteV16>("laboratoire.v16_syllo", langue),
    getListe<Terme>("laboratoire.v16_proactivites", langue),
  ]);

  return (
    <section className="page fade" id="page-laboratoire">
      <div className="page-head">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="v46-maat-emblem"
            src="/v16/embleme-maat.webp"
            alt={t["v16_tete.embleme_alt"]}
            width={1600}
            height={892}
          />
          <div className="eyebrow">{t["v16_tete.surtitre"]}</div>
          <h1>{t["v16_tete.titre"]}</h1>
          <p>{t["v16_tete.intro"]}</p>
        </div>
      </div>
      <div className="content">
        <div className="wrap">
          <p className="lead">{t["v16_ouverture.chapeau"]}</p>

          <h2 className="titre-h3">{t["v16_s1.titre"]}</h2>
          <p>{t["v16_s1.texte"]}</p>
          <GrilleCartes cartes={requetes} />
          <div className="band">
            <strong>{t["v16_s1.constat_intitule"]}</strong> {t["v16_s1.constat_texte"]}
          </div>

          <h2 className="titre-h3">{t["v16_s2.titre"]}</h2>
          <p>{t["v16_s2.p1"]}</p>
          <div className="band">
            <strong>{t["v16_s2.sequence"]}</strong>
          </div>
          <ul>
            {cascade.map((e, i) => (
              <li key={i}>
                <strong>{e.terme}</strong> {e.texte}
              </li>
            ))}
          </ul>

          <h2 className="titre-h3">{t["v16_s3.titre"]}</h2>
          <p>{t["v16_s3.p1"]}</p>
          <p>{t["v16_s3.p2"]}</p>

          <h2 className="titre-h3">{t["v16_s4.titre"]}</h2>
          <div className="grid">
            {syllogismes.map((c, i) => (
              <article className="card" key={i}>
                {c.tag ? <div className="tag">{c.tag}</div> : null}
                <h4>{c.titre}</h4>
                {(Array.isArray(c.paragraphes) ? c.paragraphes : [c.paragraphes])
                  .filter((p) => p && p.trim())
                  .map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
              </article>
            ))}
          </div>
          <p className="note">{t["v16_s4.note"]}</p>

          <h2 className="titre-h3">{t["v16_s5.titre"]}</h2>
          <p>{t["v16_s5.p1"]}</p>
          <div className="band">
            <strong>{t["v16_s5.chaine"]}</strong>
          </div>
          <p>{t["v16_s5.p2"]}</p>

          <h2 className="titre-h3">{t["v16_s6.titre"]}</h2>
          <p>{t["v16_s6.p1"]}</p>
          <ol>
            {proactivites.map((e, i) => (
              <li key={i}>
                <strong>{e.terme}</strong> {e.texte}
              </li>
            ))}
          </ol>
          <p>{t["v16_s6.p2"]}</p>
          <p>{t["v16_s6.p3"]}</p>

          <h2 className="titre-h3">{t["v16_s7.titre"]}</h2>
          <p>{t["v16_s7.p1"]}</p>
          <p>{t["v16_s7.p2"]}</p>

          <h2 className="titre-h3">{t["v16_s8.titre"]}</h2>
          <div className="band">
            <strong>{t["v16_s8.chaine"]}</strong>
          </div>
          <p>{t["v16_s8.p1"]}</p>
          <p>{t["v16_s8.p2"]}</p>

          <div className="major-section">
            <h2>{t["v16_demarche.titre"]}</h2>
            <p>
              <strong>{t["v16_demarche.p1"]}</strong>
            </p>
            <p>{t["v16_demarche.p2"]}</p>
          </div>
          <div className="band">
            <strong>{t["v16_prudence.intitule"]}</strong> {t["v16_prudence.texte"]}
          </div>
        </div>
      </div>
    </section>
  );
}

import { GrilleCartes, type CarteV16 } from "@/components/carte-concept";
import { getListe, getTextes } from "@/lib/contenu";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import { FASCICULE_01_PDF, NOTE_POSITIONNEMENT_PDF } from "@/lib/fascicule";
import { choisir } from "@/lib/choix-langue";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("transmission", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/transmission", langue });
}

/** De l’Organon à la Nouvelle Thèbes — conforme au prototype maître V16. */
export default async function TransmissionPage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, supports, atlas, bibliotheques] = await Promise.all([
    getTextes("transmission", langue),
    getListe<CarteV16>("transmission.v16_supports", langue),
    getListe<CarteV16>("transmission.v16_atlas", langue),
    getListe<CarteV16>("transmission.v16_bibliotheques", langue),
  ]);

  return (
    <section className="page fade" id="page-transmission">
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">{t["v16_tete.surtitre"]}</div>
          <h1>{t["v16_tete.titre"]}</h1>
          <p>{t["v16_tete.intro"]}</p>
        </div>
      </div>
      <div className="content">
        <div className="wrap">
          <p className="lead">{t["v16_ouverture.chapeau"]}</p>
          <p>{t["v16_ouverture.suite_1"]}</p>
          <p>{t["v16_ouverture.suite_2"]}</p>
          <div className="equation">{t["v16_ouverture.sequence"]}</div>

          <h2 className="titre-h3">{t["v16_supports.titre"]}</h2>
          <GrilleCartes
            cartes={supports}
            ids={{ 1: "fascicule-01-transmission" }}
            pieds={{
              1: (
                <>
                  <p>
                    <a className="btn secondary" href={FASCICULE_01_PDF} rel="noopener" target="_blank">
                      {choisir(langue)(
                        "Consulter le fascicule (PDF)",
                        "Read the fascicle (PDF, in French)",
                        "Consultar el fascículo (PDF, en francés)",
                        "Consultar o fascículo (PDF, em francês)",
                      )}
                    </a>
                  </p>
                  <p className="editorial-note">
                    <a href={NOTE_POSITIONNEMENT_PDF} rel="noopener" target="_blank">
                      {choisir(langue)(
                        "Lire la note de positionnement éditorial — positionnement du fascicule",
                        "Read the editorial positioning note — positioning of the fascicle (in French)",
                        "Leer la nota de posicionamiento editorial — posicionamiento del fascículo (en francés)",
                        "Ler a nota de posicionamento editorial — posicionamento do fascículo (em francês)",
                      )}
                    </a>
                  </p>
                </>
              ),
            }}
          />

          <h2 className="titre-h3">{t["v16_thebes.titre"]}</h2>
          <p>{t["v16_thebes.texte"]}</p>
          <GrilleCartes cartes={atlas} />

          <h2 className="titre-h3">{t["v16_bibliotheques.titre"]}</h2>
          <GrilleCartes cartes={bibliotheques} />
          <div className="band">{t["v16_etat.texte"]}</div>

          <h2 className="titre-h3">{t["v16_rencontre.titre"]}</h2>
          <p>{t["v16_rencontre.p1"]}</p>
          <p>{t["v16_rencontre.p2"]}</p>

          <h2 className="titre-h3">{t["v16_rupture.titre"]}</h2>
          <p>{t["v16_rupture.p1"]}</p>
          <p>{t["v16_rupture.p2"]}</p>

          <div className="band">
            <h2>{t["v16_bande.titre"]}</h2>
            <p>{t["v16_bande.p1"]}</p>
            <div className="equation">{t["v16_bande.sequence"]}</div>
            <p>{t["v16_bande.p2"]}</p>
          </div>
          <h2 className="titre-h3">{t["v16_matrice.titre"]}</h2>
          <p>{t["v16_matrice.texte"]}</p>
        </div>
      </div>
      <div className="major-section">
        <h2>{t["v16_capacite.titre"]}</h2>
        <p>{t["v16_capacite.p1"]}</p>
        <p>{t["v16_capacite.p2"]}</p>
        <p>{t["v16_capacite.p3"]}</p>
      </div>
      <div className="major-section">
        <h2>{t["v16_horizon.titre"]}</h2>
        <p>{t["v16_horizon.p1"]}</p>
        <p>{t["v16_horizon.p2"]}</p>
        <p>{t["v16_horizon.p3"]}</p>
      </div>
    </section>
  );
}

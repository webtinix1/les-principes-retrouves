import Link from "@/components/lien";
import { getRecueils, getVenteOuvrages, type OffreTome } from "@/lib/cms";
import { getTextes } from "@/lib/contenu";
import { pageMetadata } from "@/lib/seo";
import { OuvrageLecteur } from "@/components/pages/ouvrage-lecteur";
import { OuvrageArgumentaire } from "@/components/pages/ouvrage-argumentaire";
import { libellesLecture } from "@/lib/lecture";
import { textesLectureFixes } from "@/lib/lecture-fixes";
import { langueDe } from "@/lib/i18n-serveur";

type Props = { params: Promise<{ lang: string }> };
import "./ouvrage.css";

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("ouvrage", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/ouvrage", langue });
}

/**
 * Bouton d'achat d'une carte : lien vers la page produit (Boutique › Vente des
 * ouvrages) si elle est saisie, sinon vers la fiche du tome dans la librairie.
 */
function BoutonAchat({ offre, libelle, tome }: { offre?: OffreTome; libelle: string; tome: string }) {
  if (offre) {
    return (
      <a className="btn-primary" href={offre.lien} target="_blank" rel="noopener noreferrer">
        {libelle}
      </a>
    );
  }
  return (
    <Link className="btn-primary" href={`/librairie/${tome}`}>
      {libelle}
    </Link>
  );
}

/** Les ouvrages — le diptyque, prototype maître V16 (section « page-ouvrage »). */
export default async function OuvragePage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, recueils, vente, l] = await Promise.all([
    getTextes("ouvrage", langue),
    getRecueils(langue),
    getVenteOuvrages(langue),
    libellesLecture(langue),
  ]);
  // Textes dont la suite est réservée : liste « Lectures intégrales en accès libre ».
  const acces = recueils
    .map((r) => ({
      tome: r.tome,
      titre: r.tome === "tome-i" ? t["acces.tome_i"] : t["acces.tome_ii"],
      textes: r.parties.flatMap((p) => p.textes).filter((x) => x.suite_reservee),
    }))
    .filter((g) => g.textes.length > 0);
  const fixes = textesLectureFixes(langue);
  const libelleTome: Record<string, string> = { "tome-i": t["lecteur.tome_i"], "tome-ii": t["lecteur.tome_ii"] };

  return (
    <section className="page fade" id="page-ouvrage">
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">{t["entete.surtitre"]}</div>
          <h1>{t["entete.titre"]}</h1>
          <p>{t["entete.texte"]}</p>
        </div>
      </div>
      {acces.length > 0 && (
        <section className="lecture-integrale-access">
          <h2>{t["acces.titre"]}</h2>
          <p>{t["acces.chapeau"]}</p>
          {acces.map((g) => (
            <div key={g.tome} className="lecture-volume">
              <h3>{g.titre}</h3>
              <ul>
                {g.textes.map((x) => (
                  <li key={x.slug}>
                    <Link href={`/ouvrage/${g.tome}/${x.slug}`}>{x.intitule ?? x.titre}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}
      <div className="content">
        <div className="wrap">
          <p className="lead">{t["intro.chapeau"]}</p>
          <div className="status-key">{t["intro.statuts"]}</div>
          <div className="grid">
            <article className="card book-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={t["tome_i.couverture_alt"]}
                className="book-cover"
                src="/v16/couverture-tome-i.webp"
                width={730}
                height={1024}
              />
              <div className="tag">{t["tome_i.rubrique"]}</div>
              <h2 className="titre-h3">{t["tome_i.titre"]}</h2>
              <p>{t["tome_i.description"]}</p>
              <div className="price">
                {t["tome_i.prix"]} <small>{t["tome_i.prix_format"]}</small>
              </div>
              <p className="note">{t["tome_i.note"]}</p>
              <BoutonAchat offre={vente["tome-i"]} libelle={t["tome_i.bouton"]} tome="tome-i" />
            </article>
            <article className="card book-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={t["tome_ii.couverture_alt"]}
                className="book-cover"
                src="/v16/couverture-tome-ii.webp"
                width={694}
                height={1024}
              />
              <div className="tag">{t["tome_ii.rubrique"]}</div>
              <p className="author-designation">{t["tome_ii.auteur"]}</p>
              <h2 className="titre-h3">{t["tome_ii.titre"]}</h2>
              <p>{t["tome_ii.description"]}</p>
              <div className="price">
                {t["tome_ii.prix"]} <small>{t["tome_ii.prix_format"]}</small>
              </div>
              <p className="note">{t["tome_ii.note"]}</p>
              <BoutonAchat offre={vente["tome-ii"]} libelle={t["tome_ii.bouton"]} tome="tome-ii" />
            </article>
          </div>
          <OuvrageArgumentaire langue={langue} />
          <h2 className="titre-h3">{t["extraits.titre"]}</h2>
          <p className="lead">{t["extraits.chapeau"]}</p>
          <OuvrageLecteur
            tomes={recueils.map((r) => ({
              tome: r.tome,
              libelle: libelleTome[r.tome] ?? r.etiquette,
              textes: r.parties.flatMap((p) => p.textes),
            }))}
            libelles={{
              titre: t["lecteur.titre"],
              chapeau: t["lecteur.chapeau"],
              tomesAria: t["lecteur.tomes_aria"],
              consigne: t["lecteur.consigne"],
              textesAria: t["lecteur.textes_aria"],
              lireIntegral: t["lecteur.lire_integral"],
              ouvrirIntegral: t["lecteur.ouvrir_integral"],
              retour: t["lecteur.retour"],
              extrait: fixes.extrait,
            }}
            suite={{
              titre: l["suite.titre"],
              texte: l["suite.texte"],
              connexion: l["suite.connexion"],
              mention: l["suite.mention"],
              service: fixes.service,
            }}
            pdf={fixes.pdf}
          />
          <p className="note">{t["lecteur.note"]}</p>
          <p className="lead reading-notice">{t["extraits.integralite"]}</p>
          <Link className="btn-primary" href="/achat">
            {t["extraits.bouton"]}
          </Link>
        </div>
      </div>
      <div className="major-section">
        <h2>{t["diptyque.titre"]}</h2>
        <p>{t["diptyque.tome_i"]}</p>
        <p>{t["diptyque.tome_ii"]}</p>
        <p>{t["diptyque.corpus"]}</p>
      </div>
    </section>
  );
}

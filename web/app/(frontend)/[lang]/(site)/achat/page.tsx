import Link from "@/components/lien";
import { getVenteOuvrages, type OffreTome } from "@/lib/cms";
import { getTextes } from "@/lib/contenu";
import { choisir } from "@/lib/choix-langue";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import "./achat.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("achat", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/achat", langue });
}

/**
 * Bouton d'achat : lien vers la page produit Chariow quand il est saisi dans
 * le back-office (Boutique › Vente des ouvrages). Sans lien : pour le diptyque,
 * un bouton désactivé « bientôt disponible » (jamais d'ancre ni de lien
 * factice) ; pour les tomes, aucun bouton (la fiche de la librairie est proposée).
 */
function BoutonAchat({ offre, libelle, attente }: { offre?: OffreTome; libelle: string; attente?: string }) {
  if (!offre) {
    return attente ? (
      <span className="purchase-cta purchase-cta-disabled" aria-disabled="true" role="status">
        {attente}
      </span>
    ) : null;
  }
  return (
    <a className="btn-primary purchase-cta" href={offre.lien} target="_blank" rel="noopener noreferrer">
      {libelle}
    </a>
  );
}

/** Acquérir les ouvrages — Tome I, Tome II et diptyque en édition numérique PDF. */
export default async function AchatPage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, vente] = await Promise.all([getTextes("achat", langue), getVenteOuvrages(langue)]);

  const bientot = choisir(langue)(
    "Offre groupée bientôt disponible",
    "Bundle offer coming soon",
    "Oferta conjunta próximamente disponible",
    "Oferta conjunta brevemente disponível",
  );

  /** Lien vers la fiche de la librairie, proposé tant que le lien d'achat du tome n'est pas saisi. */
  const fiche = (tome: "tome-i" | "tome-ii") =>
    vente[tome] ? null : (
      <p className="note">
        <Link href={`/librairie/${tome}`}>{t["fiche.lien"]}</Link>
      </p>
    );

  return (
    <section className="page fade" id="page-achat">
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">{t["entete.surtitre"]}</div>
          <h1>{t["entete.titre"]}</h1>
          <p>{t["entete.texte"]}</p>
        </div>
      </div>
      <div className="content">
        <div className="wrap">
          <p className="lead">{t["intro.chapeau"]}</p>
          <div className="grid">
            <article className="card purchase-card">
              <div className="tag">{t["tome_i.rubrique"]}</div>
              <h2 className="titre-h3">{t["tome_i.titre"]}</h2>
              <p>{t["tome_i.description"]}</p>
              <div className="price">
                {t["tome_i.prix"]} <small>{t["tome_i.format"]}</small>
              </div>
              <BoutonAchat offre={vente["tome-i"]} libelle={t["tome_i.bouton"]} />
              {fiche("tome-i")}
            </article>
            <article className="card purchase-card">
              <div className="tag">{t["tome_ii.rubrique"]}</div>
              <h2 className="titre-h3">{t["tome_ii.titre"]}</h2>
              <p>{t["tome_ii.description"]}</p>
              <div className="price">
                {t["tome_ii.prix"]} <small>{t["tome_ii.format"]}</small>
              </div>
              <BoutonAchat offre={vente["tome-ii"]} libelle={t["tome_ii.bouton"]} />
              {fiche("tome-ii")}
            </article>
          </div>
          <article className="card purchase-card purchase-diptych">
            <div className="tag">{t["diptyque.rubrique"]}</div>
            <h2 className="titre-h3">{t["diptyque.titre"]}</h2>
            <p>{t["diptyque.description"]}</p>
            <div className="price">
              {t["diptyque.prix"]} <small>{t["diptyque.format"]}</small>
            </div>
            <BoutonAchat offre={vente.diptyque} libelle={t["diptyque.bouton"]} attente={bientot} />
          </article>
          <p className="purchase-note">{t["fin.mention"]}</p>
        </div>
      </div>
    </section>
  );
}

import { GrilleCartes, type CarteV16 } from "@/components/carte-concept";
import { getListe, getTextes } from "@/lib/contenu";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import { choisir } from "@/lib/choix-langue";
import { ConceptsRecherche } from "@/components/pages/concepts-recherche";

type Props = { params: Promise<{ lang: string }> };
import "./concepts.css";

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("concepts", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/concepts", langue });
}

/**
 * Concepts et vocabulaire de recherche — conforme au prototype maître V16.
 * Chaque concept porte une ancre stable (`/concepts#maat`).
 */
export default async function ConceptsPage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, rubriques, plans, socle, mesure, juridique, operateurs] = await Promise.all([
    getTextes("concepts", langue),
    getListe<{ rubrique: string; titre: string; texte: string }>("concepts.v74_rubriques", langue),
    getListe<CarteV16>("concepts.v16_plans", langue),
    getListe<CarteV16>("concepts.v16_socle", langue),
    getListe<CarteV16>("concepts.v16_mesure", langue),
    getListe<CarteV16>("concepts.v16_juridique", langue),
    getListe<{ terme: string; texte: string }>("concepts.v16_operateurs", langue),
  ]);

  const c = choisir(langue);
  const noms = [...new Set(rubriques.map((r) => r.rubrique))];

  return (
    <section className="page fade" id="page-concepts">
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

          <ConceptsRecherche
            langue={langue}
            libelles={{
              aria: c("Recherche dans les concepts", "Search the concepts", "Búsqueda en los conceptos", "Pesquisa nos conceitos"),
              label: c(
                "Rechercher dans les dix ensembles conceptuels",
                "Search the ten conceptual sets",
                "Buscar en los diez conjuntos conceptuales",
                "Pesquisar nos dez conjuntos conceptuais",
              ),
              placeholder: c(
                "Ex. Maât, Méthode M, symbolisation…",
                "E.g. Maat, Method M, symbolization…",
                "Ej. Maât, Método M, simbolización…",
                "Ex. Maât, Método M, simbolização…",
              ),
              effacer: c("Effacer", "Clear", "Borrar", "Limpar"),
              tous: c(
                "Les dix rubriques sont affichées. La recherche porte sur leur contenu existant.",
                "All ten sections are displayed. The search covers their existing content.",
                "Se muestran las diez rúbricas. La búsqueda se aplica a su contenido existente.",
                "As dez rubricas estão apresentadas. A pesquisa incide sobre o seu conteúdo existente.",
              ),
              resultat: c(
                "{n} rubrique(s) sur {total} correspondent à « {q} ».",
                "{n} section(s) out of {total} match “{q}”.",
                "{n} rúbrica(s) de {total} coinciden con «{q}».",
                "{n} rubrica(s) em {total} correspondem a «{q}».",
              ),
            }}
          />

          <nav aria-label={t["v74_rubriques.sommaire"]} className="v74-sommaire">
            <strong>{t["v74_rubriques.sommaire"]}</strong>
            <ol>
              {noms.map((nom, i) => (
                <li key={nom}>
                  <a href={`#rubrique-${i + 1}`}>{nom}</a>
                </li>
              ))}
            </ol>
          </nav>
          {noms.map((nom, i) => (
            <section id={`rubrique-${i + 1}`} key={nom}>
              <h2 className="titre-h3">{nom}</h2>
              {rubriques
                .filter((r) => r.rubrique === nom)
                .map((r, j) => (
                  <div key={j}>
                    <h3>{r.titre}</h3>
                    {r.texte
                      .split(/\n\s*\n/)
                      .filter((p) => p.trim())
                      .map((p, k) => (
                        <p key={k}>{p}</p>
                      ))}
                  </div>
                ))}
            </section>
          ))}

          <h2 className="titre-h3">{t["v16_plans.titre"]}</h2>
          <GrilleCartes cartes={plans} />

          <h2 className="titre-h3">{t["v16_socle.titre"]}</h2>
          <GrilleCartes cartes={socle} />

          <h2 className="titre-h3">{t["v16_genese.titre"]}</h2>
          <div className="excerpt" id="crgi">
            <div className="tag">{t["v16_genese.surtitre"]}</div>
            <div className="equation">{t["v16_genese.sequence"]}</div>
            <p>{t["v16_genese.texte"]}</p>
          </div>

          <h2 className="titre-h3">{t["v16_mesure.titre"]}</h2>
          <GrilleCartes cartes={mesure} />

          <h2 className="titre-h3">{t["v16_cascade.titre"]}</h2>
          <article className="card" id="cascade_entropique">
            <h3>{t["v16_cascade.carte_titre"]}</h3>
            <p>{t["v16_cascade.carte_p1"]}</p>
            <p>{t["v16_cascade.carte_p2"]}</p>
          </article>
          <h2 className="titre-h3">{t["v16_juridique.titre"]}</h2>
          <GrilleCartes cartes={juridique} />

          <h3 id="science_metamoderne">{t["v16_metamoderne.titre"]}</h3>
          <p>{t["v16_metamoderne.texte"]}</p>
          <p className="note">{t["v16_metamoderne.note"]}</p>

          <h3 id="ellipse_methodologique">{t["v16_ellipse.titre"]}</h3>
          <p>{t["v16_ellipse.texte"]}</p>

          <h2 className="titre-h3">{t["v16_diagnostic.titre"]}</h2>
          <p>{t["v16_diagnostic.p1"]}</p>
          <p>{t["v16_diagnostic.p2"]}</p>

          <h2 className="titre-h3">{t["v16_declin.titre"]}</h2>
          <p>{t["v16_declin.texte"]}</p>

          <h2 className="titre-h3">{t["v16_operateurs.titre"]}</h2>
          {operateurs.map((o, i) => (
            <p key={i}>
              <strong>{o.terme}</strong> : {o.texte}
            </p>
          ))}
          <p>{t["v16_operateurs.conclusion"]}</p>
          <h2 className="titre-h3">{t["v16_cascade_juridique.titre"]}</h2>
          <div className="equation">{t["v16_cascade_juridique.sequence"]}</div>
          <p>{t["v16_cascade_juridique.texte"]}</p>
          <h3 id="proactivite_guide">{t["v16_proactivite.titre"]}</h3>
          <div className="equation">{t["v16_proactivite.sequence"]}</div>
          <p>{t["v16_proactivite.texte"]}</p>
        </div>
      </div>
      <div className="major-section">
        <h2>{t["v16_canon.titre"]}</h2>
        <p>{t["v16_canon.p1"]}</p>
        <p>{t["v16_canon.p2"]}</p>
      </div>
      <div className="major-section">
        <h2>{t["v16_livre.titre"]}</h2>
        <p>{t["v16_livre.p1"]}</p>
        <p>{t["v16_livre.p2"]}</p>
      </div>
    </section>
  );
}

import Link from "@/components/lien";
import { BlocV16 } from "@/components/v16/bloc-v16";
import { getListe, getTextes } from "@/lib/contenu";
import { CarteArticle } from "@/components/blog/carte-article";
import { getArticlesUne } from "@/lib/blog";
import { getNavigation } from "@/lib/navigation-textes";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";
import { FASCICULE_01_PDF, NOTE_POSITIONNEMENT_PDF } from "@/lib/fascicule";
import { choisir } from "@/lib/choix-langue";

type Props = { params: Promise<{ lang: string }> };
import "./accueil.css";
import "./accueil-v74.css";
import "@/components/blog/blog.css";

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("accueil", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/accueil", langue });
}

type Tome = {
  etiquette: string;
  designation: string;
  titre: string;
  texte: string;
  signature: string;
  bouton: string;
  lien: string;
};

/** L'Accueil — conforme au prototype maître V16 (section « page-accueil »). */
export default async function Accueil({ params }: Props) {
  const langue = await langueDe(params);
  const [t, tomes, nav, une, textesBlog] = await Promise.all([
    getTextes("accueil", langue),
    getListe<Tome>("accueil.tomes", langue),
    getNavigation(langue),
    getArticlesUne(langue),
    getTextes("blog", langue),
  ]);
  return (
    <section className="page fade" id="page-accueil">
      <div className="fronton-bottom">
        <div className="wrap">
          {/* Titre de la page pour les lecteurs d’écran : le prototype n’en affiche pas. */}
          <h1 className="sr-only">{nav.pages.find((p) => p.href === "/accueil")?.label}</h1>
          <div className="eyebrow">{t["entree.eyebrow"]}</div>
          <p className="diptyque">{t["entree.diptyque"]}</p>
          <div className="hero-actions">
            <Link className="btn" href="/ouvrage">
              {t["entree.bouton_tome_i"]}
            </Link>
            <Link className="btn secondary" href="/ouvrage">
              {t["entree.bouton_tome_ii"]}
            </Link>
            <Link className="btn secondary" href="/institution">
              {t["entree.bouton_architecture"]}
            </Link>
          </div>
          <div className="fronton-date">
            {t["entree.signature_auteur"]}
            <br />
            {t["entree.signature_lieu"]}
          </div>
        </div>
      </div>

      <section className="home-editorial content">
        <div className="wrap">
          <div className="kicker">{t["v74_editorial.surtitre"]}</div>
          <h2>{t["v74_editorial.titre"]}</h2>
          <p className="lead">{t["v74_editorial.chapeau"]}</p>
          <p className="home-intro">{t["v74_editorial.introduction"]}</p>
          <div className="status-key">{t["v74_editorial.statuts"]}</div>
        </div>
      </section>

      <section aria-labelledby="home-blog-title" className="blog-teaser content">
        <div className="blog-teaser-inner">
          <div className="v25-overline" style={{ color: "#765400" }}>
            {t["v74_blog.surtitre"]}
          </div>
          <h2 id="home-blog-title">{t["v74_blog.titre"]}</h2>
          <p>{t["v74_blog.texte"]}</p>
          <div className="blog-feed" id="home-blog-latest">
            {une.length === 0 ? (
              <div className="blog-empty">{t["v74_blog.vide"]}</div>
            ) : (
              <div className="blog-grille">
                {une.map((a) => (
                  <CarteArticle key={a.slug} article={a} lire={textesBlog["index.lire"]} langue={langue} />
                ))}
              </div>
            )}
          </div>
          <p>
            <Link className="btn" href="/blog">
              {t["v74_blog.bouton_blog"]}
            </Link>{" "}
            <Link className="btn secondary" href="/carnet">
              {t["v74_blog.bouton_carnet"]}
            </Link>
          </p>
        </div>
      </section>

      <section className="home-featured major-section">
        <div className="wrap">
          <div className="kicker">{t["v74_une.surtitre"]}</div>
          <article className="feature-article">
            <div className="feature-copy">
              <div className="tag">{t["v74_une.etiquette"]}</div>
              <h2>{t["v74_une.titre"]}</h2>
              <p>{t["v74_une.p1"]}</p>
              <p>{t["v74_une.p2"]}</p>
              <Link className="btn" href="/manifeste">
                {t["v74_une.bouton"]}
              </Link>
            </div>
            <div className="feature-quote">
              <span>{t["v74_une.citation_etiquette"]}</span>
              <strong>{t["v74_une.citation"]}</strong>
              <small>{t["v74_une.citation_note"]}</small>
            </div>
          </article>
        </div>
      </section>

      <section className="home-articles content">
        <div className="wrap">
          <div className="kicker">{t["v74_articles.surtitre"]}</div>
          <h2>{t["v74_articles.titre"]}</h2>
          <p className="lead">{t["v74_articles.chapeau"]}</p>
          <div className="editorial-grid">
            <article className="editorial-card">
              <div className="tag">{t["v74_articles.a1_etiquette"]}</div>
              <h3>{t["v74_articles.a1_titre"]}</h3>
              <p>{t["v74_articles.a1_texte"]}</p>
              <Link className="text-link" href="/concepts">
                {t["v74_articles.a1_lien"]}
              </Link>
            </article>
            <article className="editorial-card">
              <div className="tag">{t["v74_articles.a2_etiquette"]}</div>
              <h3>{t["v74_articles.a2_titre"]}</h3>
              <p>{t["v74_articles.a2_texte"]}</p>
              <Link className="text-link" href="/concepts">
                {t["v74_articles.a2_lien"]}
              </Link>
            </article>
            <article className="editorial-card">
              <div className="tag">{t["v74_articles.a3_etiquette"]}</div>
              <h3>{t["v74_articles.a3_titre"]}</h3>
              <p>{t["v74_articles.a3_texte"]}</p>
              <Link className="text-link" href="/concepts">
                {t["v74_articles.a3_lien"]}
              </Link>
            </article>
            <article className="editorial-card">
              <div className="tag">{t["v74_articles.a4_etiquette"]}</div>
              <h3>{t["v74_articles.a4_titre"]}</h3>
              <p>{t["v74_articles.a4_texte"]}</p>
              <Link className="text-link" href="/concepts">
                {t["v74_articles.a4_lien"]}
              </Link>
            </article>
            <article className="editorial-card">
              <div className="tag">{t["v74_articles.a5_etiquette"]}</div>
              <h3>{t["v74_articles.a5_titre"]}</h3>
              <p>{t["v74_articles.a5_texte"]}</p>
              <Link className="text-link" href="/note-epistemologique">
                {t["v74_articles.a5_lien"]}
              </Link>
            </article>
            <article className="editorial-card">
              <div className="tag">{t["v74_articles.a6_etiquette"]}</div>
              <h3>{t["v74_articles.a6_titre"]}</h3>
              <p>{t["v74_articles.a6_texte"]}</p>
              <Link className="text-link" href="/declin">
                {t["v74_articles.a6_lien"]}
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="v36-meta-title" className="home-metamoderne v25-science" id="accueil-science-metamoderne">
        <div className="v25-science-shell">
          <header className="v25-science-hero">
            <div className="v25-overline">{t["v74_science.surtitre"]}</div>
            <h2 id="v36-meta-title">{t["v74_science.titre"]}</h2>
            <p className="v25-science-intro">{t["v74_science.introduction"]}</p>
            <div className="v25-thesis">{t["v74_science.these"]}</div>
            <p className="v25-provocation-note">{t["v74_science.precision"]}</p>
          </header>
          <div className="v25-science-body">
            <section className="v25-measure-question">
              <div className="v25-index">{t["v74_science.question_repere"]}</div>
              <h3>{t["v74_science.question_titre"]}</h3>
              <p>{t["v74_science.question_texte"]}</p>
            </section>
            <section className="v25-measure-chain">
              <div className="v25-index">{t["v74_science.chaine_repere"]}</div>
              <p className="v25-chain-label">{t["v74_science.chaine_titre"]}</p>
              <div className="v25-chain">{t["v74_science.chaine"]}</div>
            </section>
            <footer className="v25-science-footer">
              <p>{t["v74_science.pied"]}</p>
              <p className="v25-invitation">{t["v74_science.invitation"]}</p>
              <div className="v25-science-actions">
                <Link className="btn" href="/note-epistemologique">
                  {t["v74_science.bouton_note"]}
                </Link>
                <Link className="btn secondary" href="/laboratoire">
                  {t["v74_science.bouton_laboratoire"]}
                </Link>
              </div>
            </footer>
          </div>
        </div>
      </section>

      <section className="home-diptych major-section">
        <div className="wrap">
          <div className="kicker">{t["v74_diptyque.surtitre"]}</div>
          <h2>{t["diptyque_fondateur.titre"]}</h2>
          <div className="grid book-grid">
            {tomes.map((tome, i) => (
              <article className="card book-card" key={i}>
                <div className="tag">{tome.etiquette}</div>
                <h3>{tome.titre}</h3>
                <p>{tome.texte}</p>
                <Link className={i === 0 ? "btn" : "btn secondary"} href={tome.lien || "/ouvrage"}>
                  {tome.bouton}
                </Link>
              </article>
            ))}
          </div>
          <p className="editorial-note">{t["v74_diptyque.note"]}</p>
          <p className="editorial-note fascicule-inline-link">
            <strong>{t["v74_diptyque.fascicule_etiquette"]}</strong>{" "}
            <a href={FASCICULE_01_PDF} rel="noopener" target="_blank">
              {t["v74_diptyque.fascicule_texte"]}
            </a>
            {" · "}
            <a href={NOTE_POSITIONNEMENT_PDF} rel="noopener" target="_blank">
              {choisir(langue)(
                "Lire la note de positionnement éditorial",
                "Read the editorial positioning note (in French)",
                "Leer la nota de posicionamiento editorial (en francés)",
                "Ler a nota de posicionamento editorial (em francês)",
              )}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="home-cartouches content">
        <div className="wrap">
          <div className="kicker">{t["v74_portes.surtitre"]}</div>
          <h2>{t["v74_portes.titre"]}</h2>
          <div className="cartouche-grid">
            <article className="cartouche">
              <span>{t["v74_portes.p1_numero"]}</span>
              <h3>{t["v74_portes.p1_titre"]}</h3>
              <p>{t["v74_portes.p1_texte"]}</p>
              <Link className="text-link" href="/laboratoire">
                {t["v74_portes.p1_lien"]}
              </Link>
            </article>
            <article className="cartouche">
              <span>{t["v74_portes.p2_numero"]}</span>
              <h3>{t["v74_portes.p2_titre"]}</h3>
              <p>{t["v74_portes.p2_texte"]}</p>
              <Link className="text-link" href="/concepts">
                {t["v74_portes.p2_lien"]}
              </Link>
            </article>
            <article className="cartouche">
              <span>{t["v74_portes.p3_numero"]}</span>
              <h3>{t["v74_portes.p3_titre"]}</h3>
              <p>{t["v74_portes.p3_texte"]}</p>
              <Link className="text-link" href="/institution">
                {t["v74_portes.p3_lien"]}
              </Link>
            </article>
            <article className="cartouche">
              <span>{t["v74_portes.p4_numero"]}</span>
              <h3>{t["v74_portes.p4_titre"]}</h3>
              <p>{t["v74_portes.p4_texte"]}</p>
              <Link className="text-link" href="/transmission">
                {t["v74_portes.p4_lien"]}
              </Link>
            </article>
          </div>
          <div className="institutional-chain home-chain">
            <span>{t["v74_portes.chaine_1"]}</span>
            <b>→</b>
            <span>{t["v74_portes.chaine_2"]}</span>
            <b>→</b>
            <span>{t["v74_portes.chaine_3"]}</span>
          </div>
        </div>
      </section>

      <section className="home-kongo major-section">
        <div className="wrap">
          <div className="kicker">{t["v74_kongo.surtitre"]}</div>
          <h2>{t["v74_kongo.titre"]}</h2>
          <p>{t["v74_kongo.texte"]}</p>
          <Link className="btn" href="/kongo-kemet">
            {t["v74_kongo.bouton"]}
          </Link>
        </div>
      </section>

      <section className="home-place content">
        <div className="wrap">
          <div className="kicker">{t["v74_lieu.surtitre"]}</div>
          <h2>{t["v74_lieu.titre"]}</h2>
          <p className="lead">{t["v74_lieu.chapeau"]}</p>
          <p>{t["v74_lieu.texte"]}</p>
          <p className="home-signature">
            <strong>{t["v74_lieu.signature_nom"]}</strong>
            <br />
            {t["v74_lieu.signature_fonction"]}
            <br />
            {t["v74_lieu.signature_lieu"]}
          </p>
        </div>
      </section>

      {/* Sections de l’Accueil précédent absentes de la maquette V74 : conservées en l’état. */}
      <div className="content">
        <div className="wrap">
          <p className="lead">{t["introduction.lead"]}</p>

          <div className="band">
            <div className="tag">{t["diagnostic.tag"]}</div>
            <h2 className="titre-h3">{t["diagnostic.titre"]}</h2>
            <BlocV16 cle="accueil.diagnostic.corps">
              <p>
                Les Principes Retrouvés diagnostiquent une dynamique de dégradation : spécialisation → segmentation →
                fragmentation → désarticulation → perte de l’intelligibilité commune → désorientation → décomposition
                organique.
              </p>
              <p>
                La cascade entropique ne concerne pas seulement la connaissance. Elle peut affecter les institutions, les
                compétences, les mécanismes de décision, l’organisation de la Cité et, plus largement, toute organisation
                structurelle. Ses conséquences ultimes peuvent être le chaos — Isfet.
              </p>
              <p>
                La reconnaître, c’est rechercher les conditions d’une correction avant que la désorganisation et le chaos
                ne se consolident.
              </p>
            </BlocV16>
          </div>

          <h2 className="titre-h3">{t["ellipse.titre"]}</h2>
          <p>{t["ellipse.texte"]}</p>
          <div className="equation">{t["ellipse.equation"]}</div>
          <p>{t["ellipse.suite"]}</p>

          <h2 className="titre-h3">{t["rupture.titre"]}</h2>
          <BlocV16 cle="accueil.rupture.corps">
            <p>
              Ni l’Occident ni la science contemporaine ne constituent l’origine absolue de l’intelligibilité. Les
              Principes Retrouvés interrogent l’occidentalisation du savoir lorsqu’une trajectoire historique particulière
              est érigée en mesure exclusive de l’universel. La critique ne vise ni les sciences produites en Occident ni
              leurs chercheurs ; elle vise le monopole épistémique qui marginalise d’autres matrices intellectuelles et
              naturalise une généalogie particulière.
            </p>
            <p>
              Décoloniser le savoir ne consiste donc pas seulement à déplacer les lieux de production scientifique. Il
              faut aussi examiner les critères qui font reconnaître certaines connaissances comme universelles, tandis que
              d’autres sont reléguées ou rendues invisibles.
            </p>
          </BlocV16>

          <div className="card">
            <div className="tag">{t["socle.tag"]}</div>
            <h3>{t["socle.titre"]}</h3>
            <BlocV16 cle="accueil.socle.corps">
              <p>
                Les questions que le droit contemporain formule en termes d’ordre juste, de responsabilité fonctionnelle,
                de correction du tort et de restauration de la cohérence avaient déjà été pensées et pratiquement prises
                en charge dans la matrice kémitique de Maât. Les Principes Retrouvés entreprennent d’en restituer la
                portée principielle et les opérateurs, puis de les reconstruire dans le langage conceptuel contemporain,
                sans confondre les institutions anciennes avec les juridictions modernes.
              </p>
              <p>
                Maât constitue le socle principiel ; Σ en est la formalisation structurelle contemporaine. La pyramide
                canonique exprime l’Architecture Préalable d’Intelligibilité.
              </p>
            </BlocV16>
            <Link className="bouton-natif" href="/declaration">
              {t["socle.bouton"]}
            </Link>
          </div>

          <div className="card">
            <div className="tag">{t["science.tag"]}</div>
            <h3>{t["science.titre"]}</h3>
            <BlocV16 cle="accueil.science.corps">
              <p>
                La Science Métamoderne ne désigne pas une discipline supplémentaire. Elle travaille sur le réel à un
                niveau supérieur d’intelligibilité et prend en charge la pluralité des sciences, leurs objets, leurs
                méthodes, leurs résultats et leurs relations. Elle coordonne les connaissances différenciées et les
                réintègre dans une unité structurelle, sans fusionner les disciplines.
              </p>
              <p>
                Elle mobilise un ensemble d’instruments théoriques, conceptuels et formels : le Référentiel
                d’Intelligibilité (R), l’écart structurel Δ(R,K), le principe de Non-Perte, la Méthode M et le mouvement
                de reconstruction :
              </p>
            </BlocV16>
            <div className="equation">{t["science.equation_1"]}</div>
            <p>{t["science.mesure"]}</p>
            <div className="equation">{t["science.equation_2"]}</div>
            <Link className="bouton-natif" href="/note-epistemologique">
              {t["science.bouton"]}
            </Link>
          </div>

          <div className="band">
            <h3>{t["transmission.titre"]}</h3>
            <BlocV16 cle="accueil.transmission.corps">
              <p>
                La transmission ne consiste pas à diffuser seulement des résultats ou des ouvrages. Elle consiste à
                transmettre la capacité de reconnaître les anomalies, de retrouver les relations, de reconstruire les
                principes et de soumettre les propositions à l’épreuve.
              </p>
              <p>
                Depuis Brazzaville, Les Principes Retrouvés entendent contribuer à la reconstruction de l’universel, sans
                substituer un monopole à un autre. L’universel n’a pas de centre géographique : il doit se démontrer par
                la nécessité logique de sa structure.
              </p>
            </BlocV16>
            <Link className="bouton-natif" href="/transmission">
              {t["transmission.bouton"]}
            </Link>
          </div>

          <div className="card">
            <div className="tag">{t["rencontre.tag"]}</div>
            <h3>{t["rencontre.titre"]}</h3>
            <p>{t["rencontre.texte"]}</p>
          </div>
        </div>
      </div>
      <div className="major-section">
        <h2>{t["livre.titre"]}</h2>
        <BlocV16 cle="accueil.livre.corps">
          <p>
            Les Principes Retrouvés ne se limitent pas à la juxtaposition de disciplines ni à l’accumulation indéfinie de
            résultats. L’ambition du Livre des livres, ou Livre encyclopédique universel, est de rechercher et de
            formaliser les conditions communes de leur intelligibilité.
          </p>
          <p>
            Cette unité ne procède pas d’une fusion des sciences. Les domaines physiques, chimiques, biologiques, minéraux
            et sociaux conservent la spécificité de leurs objets, de leurs méthodes et de leurs exigences de
            démonstration. La recherche porte sur les relations structurelles qui permettent de les rapporter à une
            intelligibilité commune.
          </p>
          <p>
            Le diptyque publié constitue le premier corpus démonstratif de cette ambition : le Tome I établit la théorie
            de l’intelligibilité ; le Tome II en confronte la portée dans le champ du droit constitutionnel. Le programme
            encyclopédique est plus vaste que ces deux ouvrages.
          </p>
        </BlocV16>
      </div>
      <div className="major-section">
        <h2>{t["brazzaville.titre"]}</h2>
        <BlocV16 cle="accueil.brazzaville.corps">
          <p>
            L’entreprise se déploie depuis Brazzaville, en République du Congo. Ce lieu n’est ni un simple repère
            biographique ni un nouveau centre exclusif de l’universel. Il manifeste la possibilité de produire une
            réflexion théorique autonome depuis un espace africain, de réexaminer les généalogies du savoir et de
            déplacer le lieu depuis lequel se formulent les questions fondamentales.
          </p>
          <p>
            La portée décoloniale de la démarche tient à ce déplacement et à la reconstruction critique des conditions de
            l’universalité. Elle ne substitue pas une prétention hégémonique à une autre : l’universel se démontre par la
            nécessité logique de sa structure.
          </p>
        </BlocV16>
      </div>
    </section>
  );
}

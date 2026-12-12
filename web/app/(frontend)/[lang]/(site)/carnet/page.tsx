import Link from "@/components/lien";
import { pageMetadata } from "@/lib/seo";
import { choisir } from "@/lib/choix-langue";
import { langueDe } from "@/lib/i18n-serveur";
import type { Langue } from "@/lib/i18n";
import "@/components/pages/recherche.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

/** Titre et description de la page, dans la langue de la route. */
function metas(langue: Langue) {
  const c = choisir(langue);
  return {
    titre: c(
      "Le Carnet de recherche",
      "The Research Notebook",
      "El Cuaderno de investigación",
      "O Caderno de investigação",
    ),
    description: c(
      "Un espace distinct du Blog, consacré au cheminement de la recherche, aux observations, aux questions ouvertes et aux pistes d’approfondissement.",
      "A space distinct from the Blog, devoted to the progress of the research, to observations, open questions and avenues for further study.",
      "Un espacio distinto del Blog, dedicado al recorrido de la investigación, a las observaciones, a las cuestiones abiertas y a las vías de profundización.",
      "Um espaço distinto do Blogue, dedicado ao percurso da investigação, às observações, às questões em aberto e às pistas de aprofundamento.",
    ),
  };
}

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const m = metas(langue);
  return pageMetadata({ title: m.titre, description: m.description, path: "/carnet", langue });
}

/** Le Carnet de recherche, distinct du Blog. */
export default async function CarnetPage({ params }: Props) {
  const langue = await langueDe(params);
  const c = choisir(langue);
  const m = metas(langue);
  return (
    <section className="page fade" id="page-carnet">
      <div className="blog-hero">
        <div className="v25-overline">
          {c(
            "TRAVAUX · NOTES · PISTES DE RECHERCHE",
            "WORKS · NOTES · RESEARCH LEADS",
            "TRABAJOS · NOTAS · PISTAS DE INVESTIGACIÓN",
            "TRABALHOS · NOTAS · PISTAS DE INVESTIGAÇÃO",
          )}
        </div>
        <h1>{m.titre}</h1>
        <p>{m.description}</p>
      </div>
      <div className="blog-wrap">
        <div className="blog-notice">
          <strong>{c("Statut des contenus :", "Status of the contents:", "Estatuto de los contenidos:", "Estatuto dos conteúdos:")}</strong>{" "}
          {c(
            "les éléments du Carnet sont des notes de recherche. Ils ne constituent pas automatiquement des articles publiés, des conclusions acquises ou des positions définitives des Principes Retrouvés.",
            "the items in the Notebook are research notes. They do not automatically constitute published articles, established conclusions or definitive positions of Les Principes Retrouvés.",
            "los elementos del Cuaderno son notas de investigación. No constituyen automáticamente artículos publicados, conclusiones adquiridas o posiciones definitivas de Les Principes Retrouvés.",
            "os elementos do Caderno são notas de investigação. Não constituem automaticamente artigos publicados, conclusões adquiridas ou posições definitivas de Les Principes Retrouvés.",
          )}
        </div>
        <section aria-labelledby="carnet-purpose-title" className="blog-panel">
          <h2 id="carnet-purpose-title">
            {c("Fonction du Carnet", "Function of the Notebook", "Función del Cuaderno", "Função do Caderno")}
          </h2>
          <p>
            {c(
              "Le Carnet conserve la trace des questions en cours, des observations, des hypothèses à instruire et des matériaux à confronter. Il rend visible le travail de recherche sans confondre exploration et publication.",
              "The Notebook keeps a record of ongoing questions, observations, hypotheses to be examined and materials to be compared. It makes the research work visible without confusing exploration with publication.",
              "El Cuaderno conserva la huella de las cuestiones en curso, de las observaciones, de las hipótesis por instruir y de los materiales por confrontar. Hace visible el trabajo de investigación sin confundir exploración y publicación.",
              "O Caderno conserva o registo das questões em curso, das observações, das hipóteses a instruir e dos materiais a confrontar. Torna visível o trabalho de investigação sem confundir exploração e publicação.",
            )}
          </p>
          <div className="carnet-grid">
            <article className="carnet-card">
              <span className="blog-meta">{c("01 · EXPLORATION", "01 · EXPLORATION", "01 · EXPLORACIÓN", "01 · EXPLORAÇÃO")}</span>
              <h3>{c("Questions ouvertes", "Open questions", "Cuestiones abiertas", "Questões em aberto")}</h3>
              <p>
                {c(
                  "Problèmes identifiés et interrogations qui appellent un examen complémentaire.",
                  "Identified problems and questions that call for further examination.",
                  "Problemas identificados e interrogantes que requieren un examen complementario.",
                  "Problemas identificados e interrogações que reclamam um exame complementar.",
                )}
              </p>
            </article>
            <article className="carnet-card">
              <span className="blog-meta">{c("02 · MATÉRIAUX", "02 · MATERIALS", "02 · MATERIALES", "02 · MATERIAIS")}</span>
              <h3>{c("Corpus et observations", "Corpora and observations", "Corpus y observaciones", "Corpora e observações")}</h3>
              <p>
                {c(
                  "Sources, références et observations à vérifier, comparer ou contextualiser.",
                  "Sources, references and observations to be verified, compared or contextualized.",
                  "Fuentes, referencias y observaciones por verificar, comparar o contextualizar.",
                  "Fontes, referências e observações a verificar, comparar ou contextualizar.",
                )}
              </p>
            </article>
            <article className="carnet-card">
              <span className="blog-meta">{c("03 · ÉLABORATION", "03 · ELABORATION", "03 · ELABORACIÓN", "03 · ELABORAÇÃO")}</span>
              <h3>{c("Hypothèses de travail", "Working hypotheses", "Hipótesis de trabajo", "Hipóteses de trabalho")}</h3>
              <p>
                {c(
                  "Pistes interprétatives et constructions provisoires soumises à la discussion et à la vérification.",
                  "Interpretive leads and provisional constructions submitted to discussion and verification.",
                  "Pistas interpretativas y construcciones provisionales sometidas a la discusión y a la verificación.",
                  "Pistas interpretativas e construções provisórias submetidas à discussão e à verificação.",
                )}
              </p>
            </article>
          </div>
          <div className="blog-empty">
            {c(
              "Les premières notes seront ajoutées après leur sélection et leur classement. Aucune note de démonstration n’est inventée dans cette maquette.",
              "The first notes will be added once they have been selected and classified. No demonstration note is invented in this mock-up.",
              "Las primeras notas se añadirán tras su selección y clasificación. No se inventa ninguna nota de demostración en esta maqueta.",
              "As primeiras notas serão acrescentadas depois da sua seleção e classificação. Nenhuma nota de demonstração é inventada nesta maqueta.",
            )}
          </div>
        </section>
        <p className="blog-return-note">
          {c(
            "Les textes retenus et stabilisés pour diffusion rejoindront le",
            "The texts selected and stabilized for dissemination will join the",
            "Los textos seleccionados y estabilizados para su difusión se incorporarán al",
            "Os textos selecionados e estabilizados para difusão integrarão o",
          )}{" "}
          <Link className="text-link" href="/blog">
            {c("Blog", "Blog", "Blog", "Blogue")}
          </Link>{" "}
          {c(
            "après validation éditoriale.",
            "after editorial validation.",
            "tras su validación editorial.",
            "após validação editorial.",
          )}
        </p>
      </div>
    </section>
  );
}

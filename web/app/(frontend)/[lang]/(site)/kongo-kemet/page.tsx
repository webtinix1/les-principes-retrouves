import Link from "@/components/lien";
import { pageMetadata } from "@/lib/seo";
import { choisir } from "@/lib/choix-langue";
import { langueDe } from "@/lib/i18n-serveur";
import "@/components/pages/recherche.css";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const c = choisir(langue);
  return pageMetadata({
    title: "Kongo–Kemet",
    description: c(
      "La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne marque pas le commencement de l’histoire humaine et matérielle de cet espace.",
      "The political formation of the Kingdom of Kongo, generally situated around the fourteenth century CE, does not mark the beginning of the human and material history of this space.",
      "La formación política del Reino del Kongo, generalmente situada en torno al siglo XIV de nuestra era, no marca el comienzo de la historia humana y material de este espacio.",
      "A formação política do Reino do Kongo, geralmente situada em torno do século XIV da nossa era, não marca o início da história humana e material deste espaço.",
    ),
    path: "/kongo-kemet",
    langue,
  });
}

/** Kongo–Kemet — locus historique et civilisationnel. */
export default async function KongoKemetPage({ params }: Props) {
  const langue = await langueDe(params);
  const c = choisir(langue);
  return (
    <section className="page fade" id="page-kongo-kemet">
      <div className="research-hero">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="v47-maat-emblem"
            src="/v16/embleme-maat.webp"
            alt={c(
              "Emblème de Maât : plume centrale et ailes dorées déployées",
              "Emblem of Maat: a central feather and outspread golden wings",
              "Emblema de Maat: pluma central y alas doradas desplegadas",
              "Emblema de Maat: pluma central e asas douradas desdobradas",
            )}
            width={1600}
            height={892}
            loading="lazy"
          />
          <div className="eyebrow">
            {c(
              "Locus historique et civilisationnel",
              "Historical and civilizational locus",
              "Locus histórico y civilizatorio",
              "Locus histórico e civilizacional",
            )}
          </div>
          <h1>KONGO–KEMET</h1>
          <p className="kongo-hook">
            <strong>
              {c(
                "LE XIVe SIÈCLE DATE UN ROYAUME. IL NE DATE PAS LA NAISSANCE DE L’ESPACE KONGO.",
                "THE FOURTEENTH CENTURY DATES A KINGDOM. IT DOES NOT DATE THE BIRTH OF THE KONGO SPACE.",
                "EL SIGLO XIV FECHA UN REINO. NO FECHA EL NACIMIENTO DEL ESPACIO KONGO.",
                "O SÉCULO XIV DATA UM REINO. NÃO DATA O NASCIMENTO DO ESPAÇO KONGO.",
              )}
            </strong>
          </p>
          <p>
            {c(
              "La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne marque pas le commencement de l’histoire humaine et matérielle de cet espace.",
              "The political formation of the Kingdom of Kongo, generally situated around the fourteenth century CE, does not mark the beginning of the human and material history of this space.",
              "La formación política del Reino del Kongo, generalmente situada en torno al siglo XIV de nuestra era, no marca el comienzo de la historia humana y material de este espacio.",
              "A formação política do Reino do Kongo, geralmente situada em torno do século XIV da nossa era, não marca o início da história humana e material deste espaço.",
            )}
          </p>
          <p>
            {c(
              "Thèse directrice et reconstruction des articulations historiques et civilisationnelles Kongo–Kemet",
              "Guiding thesis and reconstruction of the historical and civilizational articulations of Kongo–Kemet",
              "Tesis rectora y reconstrucción de las articulaciones históricas y civilizatorias Kongo–Kemet",
              "Tese diretora e reconstrução das articulações históricas e civilizacionais Kongo–Kemet",
            )}
          </p>
        </div>
      </div>
      <div className="research-body">
        <section className="research-section">
          <h2>{c("1. La thèse directrice", "1. The guiding thesis", "1. La tesis rectora", "1. A tese diretora")}</h2>
          <p>
            {c(
              "L’espace historique Kongo possède une profondeur humaine, culturelle et civilisationnelle plurimillénaire, antérieure à la formation politique du Royaume du Kongo. Cette profondeur constitue le point de départ de la reconstruction des articulations civilisationnelles entre les matrices historiques et culturelles de l’espace Kongo et les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie.",
              "The historic Kongo space possesses a multi-millennial human, cultural and civilizational depth, predating the political formation of the Kingdom of Kongo. This depth is the starting point for the reconstruction of the civilizational articulations between the historical and cultural matrices of the Kongo space and the Kemetic centres of Thebes, Memphis and Alexandria.",
              "El espacio histórico Kongo posee una profundidad humana, cultural y civilizatoria plurimilenaria, anterior a la formación política del Reino del Kongo. Esta profundidad constituye el punto de partida de la reconstrucción de las articulaciones civilizatorias entre las matrices históricas y culturales del espacio Kongo y los focos kemíticos de Tebas, Menfis y Alejandría.",
              "O espaço histórico Kongo possui uma profundidade humana, cultural e civilizacional plurimilenar, anterior à formação política do Reino do Kongo. Esta profundidade constitui o ponto de partida da reconstrução das articulações civilizacionais entre as matrizes históricas e culturais do espaço Kongo e os focos kemíticos de Tebas, de Mênfis e de Alexandria.",
            )}
          </p>
          <div className="research-note">
            {c(
              "Le programme assume cette perspective de reconstruction civilisationnelle. Il en établit les articulations par l’étude des structures, des invariants, des configurations, des traces, des chronologies et des trajectoires. La distinction entre profondeur historique établie, relations documentées et interprétations reconstruites demeure une exigence de méthode ; elle ne doit pas devenir un principe d’effacement de la thèse.",
              "The programme assumes this perspective of civilizational reconstruction. It establishes its articulations through the study of structures, invariants, configurations, traces, chronologies and trajectories. The distinction between established historical depth, documented relations and reconstructed interpretations remains a requirement of method; it must not become a principle for erasing the thesis.",
              "El programa asume esta perspectiva de reconstrucción civilizatoria. Establece sus articulaciones mediante el estudio de las estructuras, los invariantes, las configuraciones, las huellas, las cronologías y las trayectorias. La distinción entre profundidad histórica establecida, relaciones documentadas e interpretaciones reconstruidas sigue siendo una exigencia de método; no debe convertirse en un principio de borrado de la tesis.",
              "O programa assume esta perspetiva de reconstrução civilizacional. Estabelece as suas articulações pelo estudo das estruturas, dos invariantes, das configurações, dos vestígios, das cronologias e das trajetórias. A distinção entre profundidade histórica estabelecida, relações documentadas e interpretações reconstruídas continua a ser uma exigência de método; não deve tornar-se um princípio de apagamento da tese.",
            )}
          </div>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "2. Les questions centrales de la reconstruction",
              "2. The central questions of the reconstruction",
              "2. Las cuestiones centrales de la reconstrucción",
              "2. As questões centrais da reconstrução",
            )}
          </h2>
          <p>
            {c(
              "La thèse directrice étant posée, le travail porte sur l’établissement différencié de ses articulations historiques et civilisationnelles. Il s’agit de préciser les dimensions du soubassement étudié — substrat, antériorité, relation structurale, circulation, transmission et continuité — et d’en restituer les configurations sans confondre leurs statuts.",
              "The guiding thesis having been laid down, the work concerns the differentiated establishment of its historical and civilizational articulations. It is a matter of specifying the dimensions of the foundation under study — substratum, anteriority, structural relation, circulation, transmission and continuity — and of restoring its configurations without confusing their statuses.",
              "Planteada la tesis rectora, el trabajo versa sobre el establecimiento diferenciado de sus articulaciones históricas y civilizatorias. Se trata de precisar las dimensiones del fundamento estudiado — sustrato, anterioridad, relación estructural, circulación, transmisión y continuidad — y de restituir sus configuraciones sin confundir sus estatutos.",
              "Posta a tese diretora, o trabalho incide sobre o estabelecimento diferenciado das suas articulações históricas e civilizacionais. Trata-se de precisar as dimensões do alicerce estudado — substrato, anterioridade, relação estrutural, circulação, transmissão e continuidade — e de restituir as suas configurações sem confundir os respetivos estatutos.",
            )}
          </p>
          <ul className="research-list">
            <li>
              {c(
                "Quelles chronologies locales et interrégionales permettent de situer les configurations étudiées ?",
                "Which local and interregional chronologies make it possible to situate the configurations under study?",
                "¿Qué cronologías locales e interregionales permiten situar las configuraciones estudiadas?",
                "Que cronologias locais e inter-regionais permitem situar as configurações estudadas?",
              )}
            </li>
            <li>
              {c(
                "Quelles données matérielles, linguistiques, symboliques, historiques ou organisationnelles éclairent chacune de ces configurations ?",
                "Which material, linguistic, symbolic, historical or organizational data shed light on each of these configurations?",
                "¿Qué datos materiales, lingüísticos, simbólicos, históricos u organizativos iluminan cada una de estas configuraciones?",
                "Que dados materiais, linguísticos, simbólicos, históricos ou organizacionais iluminam cada uma destas configurações?",
              )}
            </li>
            <li>
              {c(
                "Quels mécanismes de circulation, de transmission, de transformation ou de continuité ressortent des corpus et des contextes documentés ?",
                "Which mechanisms of circulation, transmission, transformation or continuity emerge from the corpora and documented contexts?",
                "¿Qué mecanismos de circulación, de transmisión, de transformación o de continuidad se desprenden de los corpus y de los contextos documentados?",
                "Que mecanismos de circulação, de transmissão, de transformação ou de continuidade resultam dos corpora e dos contextos documentados?",
              )}
            </li>
            <li>
              {c(
                "Quelles relations sont établies, lesquelles relèvent d’une reconstruction argumentée et lesquelles exigent encore des matériaux spécifiques ?",
                "Which relations are established, which belong to an argued reconstruction and which still require specific materials?",
                "¿Qué relaciones están establecidas, cuáles pertenecen a una reconstrucción argumentada y cuáles exigen todavía materiales específicos?",
                "Que relações estão estabelecidas, quais decorrem de uma reconstrução argumentada e quais exigem ainda materiais específicos?",
              )}
            </li>
            <li>
              {c(
                "Quelles interprétations concurrentes doivent être confrontées afin de préciser la portée de chaque résultat ?",
                "Which competing interpretations must be confronted in order to specify the scope of each result?",
                "¿Qué interpretaciones concurrentes deben confrontarse para precisar el alcance de cada resultado?",
                "Que interpretações concorrentes devem ser confrontadas para precisar o alcance de cada resultado?",
              )}
            </li>
          </ul>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "3. Le corpus à constituer",
              "3. The corpus to be constituted",
              "3. El corpus por constituir",
              "3. O corpus a constituir",
            )}
          </h2>
          <div className="research-cards">
            <article className="research-card">
              <h3>
                {c(
                  "Archéologie et matérialité",
                  "Archaeology and materiality",
                  "Arqueología y materialidad",
                  "Arqueologia e materialidade",
                )}
              </h3>
              <p>
                {c(
                  "Sites, vestiges datés, objets, matériaux, techniques, morphologies, contextes de découverte, données stratigraphiques et archéométriques lorsqu’elles existent.",
                  "Sites, dated remains, objects, materials, techniques, morphologies, contexts of discovery, stratigraphic and archaeometric data where they exist.",
                  "Yacimientos, vestigios fechados, objetos, materiales, técnicas, morfologías, contextos de hallazgo, datos estratigráficos y arqueométricos cuando existen.",
                  "Sítios, vestígios datados, objetos, materiais, técnicas, morfologias, contextos de descoberta, dados estratigráficos e arqueométricos quando existam.",
                )}
              </p>
            </article>
            <article className="research-card">
              <h3>
                {c(
                  "Structures et invariants",
                  "Structures and invariants",
                  "Estructuras e invariantes",
                  "Estruturas e invariantes",
                )}
              </h3>
              <p>
                {c(
                  "Morphologies architecturales, organisation de l’espace, relations entre espace, fonction, symbolisme, autorité et production, selon les sources disponibles.",
                  "Architectural morphologies, organization of space, relations between space, function, symbolism, authority and production, according to the available sources.",
                  "Morfologías arquitectónicas, organización del espacio, relaciones entre espacio, función, simbolismo, autoridad y producción, según las fuentes disponibles.",
                  "Morfologias arquitetónicas, organização do espaço, relações entre espaço, função, simbolismo, autoridade e produção, segundo as fontes disponíveis.",
                )}
              </p>
            </article>
            <article className="research-card">
              <h3>
                {c(
                  "Linguistique et systèmes symboliques",
                  "Linguistics and symbolic systems",
                  "Lingüística y sistemas simbólicos",
                  "Linguística e sistemas simbólicos",
                )}
              </h3>
              <p>
                {c(
                  "Corpus linguistiques, structures sémantiques, lexèmes, morphologie, phonologie, inscriptions, motifs et supports étudiés dans leur contexte.",
                  "Linguistic corpora, semantic structures, lexemes, morphology, phonology, inscriptions, motifs and media studied in their context.",
                  "Corpus lingüísticos, estructuras semánticas, lexemas, morfología, fonología, inscripciones, motivos y soportes estudiados en su contexto.",
                  "Corpora linguísticos, estruturas semânticas, lexemas, morfologia, fonologia, inscrições, motivos e suportes estudados no seu contexto.",
                )}
              </p>
            </article>
            <article className="research-card">
              <h3>
                {c(
                  "Histoire et trajectoires",
                  "History and trajectories",
                  "Historia y trayectorias",
                  "História e trajetórias",
                )}
              </h3>
              <p>
                {c(
                  "Chronologies locales et interrégionales, réseaux, routes, déplacements, échanges, médiations et critique de provenance des sources.",
                  "Local and interregional chronologies, networks, routes, movements, exchanges, mediations and critique of the provenance of sources.",
                  "Cronologías locales e interregionales, redes, rutas, desplazamientos, intercambios, mediaciones y crítica de la procedencia de las fuentes.",
                  "Cronologias locais e inter-regionais, redes, rotas, deslocações, trocas, mediações e crítica da proveniência das fontes.",
                )}
              </p>
            </article>
            <article className="research-card">
              <h3>
                {c(
                  "Configurations civilisationnelles",
                  "Civilizational configurations",
                  "Configuraciones civilizatorias",
                  "Configurações civilizacionais",
                )}
              </h3>
              <p>
                {c(
                  "Institutions, formes d’autorité, modes de production, cosmologies et relations entre ordre, société et environnement.",
                  "Institutions, forms of authority, modes of production, cosmologies and relations between order, society and environment.",
                  "Instituciones, formas de autoridad, modos de producción, cosmologías y relaciones entre orden, sociedad y entorno.",
                  "Instituições, formas de autoridade, modos de produção, cosmologias e relações entre ordem, sociedade e ambiente.",
                )}
              </p>
            </article>
          </div>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "4. La matrice de distinction",
              "4. The matrix of distinction",
              "4. La matriz de distinción",
              "4. A matriz de distinção",
            )}
          </h2>
          <p>
            {c(
              "La comparaison doit éviter de transformer une similitude en preuve d’origine commune. Chaque notion possède un statut distinct :",
              "Comparison must avoid turning a similarity into proof of common origin. Each notion has a distinct status:",
              "La comparación debe evitar transformar una similitud en prueba de origen común. Cada noción posee un estatuto distinto:",
              "A comparação deve evitar transformar uma semelhança em prova de origem comum. Cada noção possui um estatuto distinto:",
            )}
          </p>
          <div className="distinction-grid">
            <div className="distinction">
              <strong>{c("Ressemblance", "Resemblance", "Semejanza", "Semelhança")}</strong>
              <br />
              {c(
                "Observation de similitudes, sans implication automatique d’une origine commune.",
                "Observation of similarities, without automatic implication of a common origin.",
                "Observación de similitudes, sin implicación automática de un origen común.",
                "Observação de similitudes, sem implicação automática de uma origem comum.",
              )}
            </div>
            <div className="distinction">
              <strong>{c("Invariant", "Invariant", "Invariante", "Invariante")}</strong>
              <br />
              {c(
                "Structure récurrente définie par des critères explicites ; son origine demeure à établir.",
                "Recurrent structure defined by explicit criteria; its origin remains to be established.",
                "Estructura recurrente definida por criterios explícitos; su origen queda por establecer.",
                "Estrutura recorrente definida por critérios explícitos; a sua origem está por estabelecer.",
              )}
            </div>
            <div className="distinction">
              <strong>{c("Convergence", "Convergence", "Convergencia", "Convergência")}</strong>
              <br />
              {c(
                "Émergence comparable pouvant avoir des causes indépendantes.",
                "Comparable emergence that may have independent causes.",
                "Emergencia comparable que puede tener causas independientes.",
                "Emergência comparável que pode ter causas independentes.",
              )}
            </div>
            <div className="distinction">
              <strong>{c("Circulation", "Circulation", "Circulación", "Circulação")}</strong>
              <br />
              {c(
                "Déplacement ou échange documenté ou étayé par des indices spécifiques.",
                "Movement or exchange that is documented or supported by specific indications.",
                "Desplazamiento o intercambio documentado o respaldado por indicios específicos.",
                "Deslocação ou troca documentada ou apoiada em indícios específicos.",
              )}
            </div>
            <div className="distinction">
              <strong>{c("Transmission", "Transmission", "Transmisión", "Transmissão")}</strong>
              <br />
              {c(
                "Mécanisme et trajectoire de transfert à établir.",
                "Mechanism and trajectory of transfer to be established.",
                "Mecanismo y trayectoria de transferencia por establecer.",
                "Mecanismo e trajetória de transferência a estabelecer.",
              )}
            </div>
            <div className="distinction">
              <strong>{c("Continuité", "Continuity", "Continuidad", "Continuidade")}</strong>
              <br />
              {c(
                "Relation diachronique à documenter.",
                "Diachronic relation to be documented.",
                "Relación diacrónica por documentar.",
                "Relação diacrónica a documentar.",
              )}
            </div>
            <div className="distinction">
              <strong>{c("Filiation", "Filiation", "Filiación", "Filiação")}</strong>
              <br />
              {c(
                "Relation historique précise nécessitant des preuves spécifiques.",
                "Precise historical relation requiring specific proofs.",
                "Relación histórica precisa que requiere pruebas específicas.",
                "Relação histórica precisa que exige provas específicas.",
              )}
            </div>
          </div>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "5. Le protocole comparatif",
              "5. The comparative protocol",
              "5. El protocolo comparativo",
              "5. O protocolo comparativo",
            )}
          </h2>
          <p>
            {c(
              "Chaque comparaison doit faire l’objet d’une fiche qui précise la proposition, les sites et corpus, la datation, le contexte, l’observation, les critères de comparaison, les hypothèses concurrentes, le niveau de confiance, les lacunes, les limites de conclusion, les sources et la prochaine vérification.",
              "Each comparison must be the subject of a sheet specifying the proposition, the sites and corpora, the dating, the context, the observation, the criteria of comparison, the competing hypotheses, the level of confidence, the gaps, the limits of conclusion, the sources and the next verification.",
              "Cada comparación debe ser objeto de una ficha que precise la proposición, los yacimientos y corpus, la datación, el contexto, la observación, los criterios de comparación, las hipótesis concurrentes, el nivel de confianza, las lagunas, los límites de la conclusión, las fuentes y la próxima verificación.",
              "Cada comparação deve ser objeto de uma ficha que precise a proposição, os sítios e corpora, a datação, o contexto, a observação, os critérios de comparação, as hipóteses concorrentes, o nível de confiança, as lacunas, os limites da conclusão, as fontes e a próxima verificação.",
            )}
          </p>
          <p>
            {c(
              "La comparaison doit toujours distinguer ce que l’observation permet de dire de ce qu’elle ne permet pas encore de conclure.",
              "Comparison must always distinguish what observation allows us to say from what it does not yet allow us to conclude.",
              "La comparación debe distinguir siempre lo que la observación permite decir de lo que todavía no permite concluir.",
              "A comparação deve sempre distinguir o que a observação permite dizer daquilo que ainda não permite concluir.",
            )}
          </p>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "6. L’articulation avec Maât–Σ et la méthode reconstructive",
              "6. Articulation with Maat–Σ and the reconstructive method",
              "6. La articulación con Maat–Σ y el método reconstructivo",
              "6. A articulação com Maat–Σ e o método reconstrutivo",
            )}
          </h2>
          <p>
            {c(
              "La matrice Maât–Σ constitue le fondement épistémologique de cette entreprise de reconstruction. Maât désigne le principe d’intelligibilité au niveau principiel ; Σ en constitue la formalisation structurelle contemporaine. Cette matrice fournit le principe à partir duquel les structures, les relations et les transformations civilisationnelles sont examinées. Elle ne préjuge pas des résultats particuliers : elle rend possible leur mise en relation et leur intelligibilité.",
              "The Maat–Σ matrix is the epistemological foundation of this undertaking of reconstruction. Maat designates the principle of intelligibility at the principial level; Σ is its contemporary structural formalization. This matrix provides the principle from which civilizational structures, relations and transformations are examined. It does not prejudge particular results: it makes possible their relation to one another and their intelligibility.",
              "La matriz Maat–Σ constituye el fundamento epistemológico de esta empresa de reconstrucción. Maat designa el principio de inteligibilidad en el nivel principial; Σ constituye su formalización estructural contemporánea. Esta matriz proporciona el principio a partir del cual se examinan las estructuras, las relaciones y las transformaciones civilizatorias. No prejuzga los resultados particulares: hace posible su puesta en relación y su inteligibilidad.",
              "A matriz Maat–Σ constitui o fundamento epistemológico deste empreendimento de reconstrução. Maat designa o princípio de inteligibilidade ao nível principial; Σ constitui a sua formalização estrutural contemporânea. Esta matriz fornece o princípio a partir do qual as estruturas, as relações e as transformações civilizacionais são examinadas. Não prejulga os resultados particulares: torna possível a sua colocação em relação e a sua inteligibilidade.",
            )}
          </p>
          <p>
            {c(
              "La Chaîne Reconstructive de la Genèse de l’Intelligibilité constitue l’instrument méthodologique de cette recherche. Elle organise la remontée des manifestations observables vers les relations, les médiations et les principes qui structurent les configurations étudiées. Elle permet de confronter les données, de restituer les articulations et de ne pas réduire la reconstruction à la juxtaposition de ressemblances.",
              "The Reconstructive Chain of the Genesis of Intelligibility is the methodological instrument of this research. It organizes the ascent from observable manifestations towards the relations, mediations and principles that structure the configurations under study. It makes it possible to confront data, to restore articulations and not to reduce the reconstruction to a juxtaposition of resemblances.",
              "La Cadena Reconstructiva de la Génesis de la Inteligibilidad constituye el instrumento metodológico de esta investigación. Organiza el ascenso de las manifestaciones observables hacia las relaciones, las mediaciones y los principios que estructuran las configuraciones estudiadas. Permite confrontar los datos, restituir las articulaciones y no reducir la reconstrucción a la yuxtaposición de semejanzas.",
              "A Cadeia Reconstrutiva da Génese da Inteligibilidade constitui o instrumento metodológico desta investigação. Organiza a subida das manifestações observáveis para as relações, as mediações e os princípios que estruturam as configurações estudadas. Permite confrontar os dados, restituir as articulações e não reduzir a reconstrução à justaposição de semelhanças.",
            )}
          </p>
          <p>
            {c(
              "La pyramide Maât–Σ, la Chaîne Reconstructive et la Méthode M conservent leurs fonctions distinctes : architecture préalable d’intelligibilité, genèse des opérations de connaissance et mouvement de reconstruction à partir du savoir constitué. Leur articulation donne au programme son assise épistémologique et méthodologique.",
              "The Maat–Σ pyramid, the Reconstructive Chain and Method M retain their distinct functions: prior architecture of intelligibility, genesis of the operations of knowledge and movement of reconstruction from established knowledge. Their articulation gives the programme its epistemological and methodological basis.",
              "La pirámide Maat–Σ, la Cadena Reconstructiva y el Método M conservan sus funciones distintas: arquitectura previa de inteligibilidad, génesis de las operaciones de conocimiento y movimiento de reconstrucción a partir del saber constituido. Su articulación da al programa su base epistemológica y metodológica.",
              "A pirâmide Maat–Σ, a Cadeia Reconstrutiva e o Método M conservam as suas funções distintas: arquitetura prévia da inteligibilidade, génese das operações de conhecimento e movimento de reconstrução a partir do saber constituído. A sua articulação confere ao programa o seu assento epistemológico e metodológico.",
            )}
          </p>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "7. Les phases du programme",
              "7. The phases of the programme",
              "7. Las fases del programa",
              "7. As fases do programa",
            )}
          </h2>
          <ol className="research-list">
            <li>
              <strong>{c("Définition :", "Definition:", "Definición:", "Definição:")}</strong>{" "}
              {c(
                "préciser les propositions particulières, les termes opératoires, les chronologies, les sites et les corpus à partir de la thèse directrice.",
                "specify the particular propositions, the operative terms, the chronologies, the sites and the corpora on the basis of the guiding thesis.",
                "precisar las proposiciones particulares, los términos operativos, las cronologías, los yacimientos y los corpus a partir de la tesis rectora.",
                "precisar as proposições particulares, os termos operatórios, as cronologias, os sítios e os corpora a partir da tese diretora.",
              )}
            </li>
            <li>
              <strong>
                {c("Constitution du corpus :", "Constitution of the corpus:", "Constitución del corpus:", "Constituição do corpus:")}
              </strong>{" "}
              {c(
                "inventorier les sources, les sites, les collections et les expertises nécessaires.",
                "inventory the necessary sources, sites, collections and expertise.",
                "inventariar las fuentes, los yacimientos, las colecciones y las competencias necesarias.",
                "inventariar as fontes, os sítios, as coleções e as competências necessárias.",
              )}
            </li>
            <li>
              <strong>{c("Comparaison :", "Comparison:", "Comparación:", "Comparação:")}</strong>{" "}
              {c(
                "construire les fiches, tester les hypothèses alternatives et documenter les convergences, divergences et lacunes.",
                "build the sheets, test the alternative hypotheses and document convergences, divergences and gaps.",
                "construir las fichas, someter a prueba las hipótesis alternativas y documentar las convergencias, divergencias y lagunas.",
                "construir as fichas, testar as hipóteses alternativas e documentar as convergências, divergências e lacunas.",
              )}
            </li>
            <li>
              <strong>{c("Reconstruction :", "Reconstruction:", "Reconstrucción:", "Reconstrução:")}</strong>{" "}
              {c(
                "identifier les structures et principes candidats, puis soumettre les interprétations à la critique spécialisée.",
                "identify candidate structures and principles, then submit the interpretations to specialist critique.",
                "identificar las estructuras y los principios candidatos y someter después las interpretaciones a la crítica especializada.",
                "identificar as estruturas e os princípios candidatos e submeter depois as interpretações à crítica especializada.",
              )}
            </li>
            <li>
              <strong>{c("Publication :", "Publication:", "Publicación:", "Publicação:")}</strong>{" "}
              {c(
                "produire dossiers, articles, communications, cartographies documentaires et synthèses révisables.",
                "produce dossiers, articles, papers, documentary maps and revisable syntheses.",
                "producir dosieres, artículos, comunicaciones, cartografías documentales y síntesis revisables.",
                "produzir dossiês, artigos, comunicações, cartografias documentais e sínteses revisíveis.",
              )}
            </li>
          </ol>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "8. Portée et exigence de preuve",
              "8. Scope and requirement of proof",
              "8. Alcance y exigencia de prueba",
              "8. Alcance e exigência de prova",
            )}
          </h2>
          <p>
            {c(
              "L’ambition civilisationnelle et la thèse directrice du programme sont pleinement assumées. Les données mobilisées doivent être documentées et leur provenance rendue visible ; les chronologies, les continuités et les articulations particulières sont établies à partir des corpus, des contextes et des méthodes appropriés. La critique des sources sert à consolider la reconstruction et à préciser la portée des résultats ; elle ne transforme pas les limites d’un corpus particulier en réserve générale sur l’ensemble du programme.",
              "The civilizational ambition and the guiding thesis of the programme are fully assumed. The data mobilized must be documented and their provenance made visible; chronologies, continuities and particular articulations are established on the basis of appropriate corpora, contexts and methods. Source criticism serves to consolidate the reconstruction and to specify the scope of the results; it does not turn the limits of a particular corpus into a general reservation about the programme as a whole.",
              "La ambición civilizatoria y la tesis rectora del programa se asumen plenamente. Los datos movilizados deben estar documentados y su procedencia hacerse visible; las cronologías, las continuidades y las articulaciones particulares se establecen a partir de los corpus, los contextos y los métodos apropiados. La crítica de las fuentes sirve para consolidar la reconstrucción y precisar el alcance de los resultados; no convierte los límites de un corpus particular en reserva general sobre el conjunto del programa.",
              "A ambição civilizacional e a tese diretora do programa são plenamente assumidas. Os dados mobilizados devem ser documentados e a sua proveniência tornada visível; as cronologias, as continuidades e as articulações particulares são estabelecidas a partir dos corpora, dos contextos e dos métodos apropriados. A crítica das fontes serve para consolidar a reconstrução e precisar o alcance dos resultados; não transforma os limites de um corpus particular numa reserva geral sobre o conjunto do programa.",
            )}
          </p>
          <p>
            {c(
              "Une ressemblance n’est pas encore une filiation ; une contemporanéité n’est pas une preuve de contact ; une lacune documentaire n’est pas une preuve d’absence. Cette règle porte sur l’établissement des relations historiques particulières : elle organise la démonstration, sans suspendre la thèse directrice.",
              "A resemblance is not yet a filiation; contemporaneity is not proof of contact; a documentary gap is not proof of absence. This rule concerns the establishment of particular historical relations: it organizes the demonstration without suspending the guiding thesis.",
              "Una semejanza no es todavía una filiación; una contemporaneidad no es una prueba de contacto; una laguna documental no es una prueba de ausencia. Esta regla se refiere al establecimiento de las relaciones históricas particulares: organiza la demostración sin suspender la tesis rectora.",
              "Uma semelhança não é ainda uma filiação; uma contemporaneidade não é uma prova de contacto; uma lacuna documental não é uma prova de ausência. Esta regra incide sobre o estabelecimento das relações históricas particulares: organiza a demonstração, sem suspender a tese diretora.",
            )}
          </p>
          <p>
            {c(
              "Les rapprochements phonétiques ou symboliques isolés ne constituent pas, à eux seuls, des preuves de filiation. Toute proposition de transmission ou de continuité doit être étayée par des indices convergents, replacés dans leurs contextes chronologiques, linguistiques, matériels et historiques.",
              "Isolated phonetic or symbolic parallels do not, on their own, constitute proofs of filiation. Every proposition of transmission or continuity must be supported by convergent indications, replaced in their chronological, linguistic, material and historical contexts.",
              "Los acercamientos fonéticos o simbólicos aislados no constituyen, por sí solos, pruebas de filiación. Toda proposición de transmisión o de continuidad debe estar respaldada por indicios convergentes, situados de nuevo en sus contextos cronológicos, lingüísticos, materiales e históricos.",
              "As aproximações fonéticas ou simbólicas isoladas não constituem, por si sós, provas de filiação. Toda a proposição de transmissão ou de continuidade deve ser apoiada em indícios convergentes, recolocados nos seus contextos cronológicos, linguísticos, materiais e históricos.",
            )}
          </p>
        </section>
        <section className="research-section">
          <h2>
            {c(
              "9. Hiérarchie des niveaux de démonstration",
              "9. Hierarchy of the levels of demonstration",
              "9. Jerarquía de los niveles de demostración",
              "9. Hierarquia dos níveis de demonstração",
            )}
          </h2>
          <p>
            {c(
              "Le programme distingue constamment quatre niveaux complémentaires : les faits et observations documentés ; les comparaisons fonctionnelles fondées sur des critères explicites ; les reconstructions de structures et d’articulations ; enfin, les propositions relatives aux mécanismes historiques de circulation, de transmission ou de filiation. Ces niveaux se répondent sans se confondre.",
              "The programme constantly distinguishes four complementary levels: documented facts and observations; functional comparisons based on explicit criteria; reconstructions of structures and articulations; and, finally, propositions concerning the historical mechanisms of circulation, transmission or filiation. These levels answer to one another without being confused.",
              "El programa distingue constantemente cuatro niveles complementarios: los hechos y observaciones documentados; las comparaciones funcionales fundadas en criterios explícitos; las reconstrucciones de estructuras y de articulaciones; y, por último, las proposiciones relativas a los mecanismos históricos de circulación, de transmisión o de filiación. Estos niveles se responden sin confundirse.",
              "O programa distingue constantemente quatro níveis complementares: os factos e observações documentados; as comparações funcionais fundadas em critérios explícitos; as reconstruções de estruturas e de articulações; por fim, as proposições relativas aos mecanismos históricos de circulação, de transmissão ou de filiação. Estes níveis correspondem-se sem se confundirem.",
            )}
          </p>
          <p>
            {c(
              "La profondeur plurimillénaire de l’espace historique Kongo constitue le socle du programme. Les relations particulières entre cet espace et les foyers kémitiques sont étudiées à partir de leurs traces, de leurs chronologies et de leurs médiations. La démonstration progresse ainsi par établissement des articulations, sans réduire la thèse directrice à la somme provisoire des fiches déjà constituées.",
              "The multi-millennial depth of the historic Kongo space is the foundation of the programme. The particular relations between this space and the Kemetic centres are studied on the basis of their traces, chronologies and mediations. The demonstration thus progresses by establishing articulations, without reducing the guiding thesis to the provisional sum of the sheets already compiled.",
              "La profundidad plurimilenaria del espacio histórico Kongo constituye el cimiento del programa. Las relaciones particulares entre este espacio y los focos kemíticos se estudian a partir de sus huellas, de sus cronologías y de sus mediaciones. La demostración avanza así mediante el establecimiento de las articulaciones, sin reducir la tesis rectora a la suma provisional de las fichas ya constituidas.",
              "A profundidade plurimilenar do espaço histórico Kongo constitui o alicerce do programa. As relações particulares entre este espaço e os focos kemíticos são estudadas a partir dos seus vestígios, das suas cronologias e das suas mediações. A demonstração progride assim pelo estabelecimento das articulações, sem reduzir a tese diretora à soma provisória das fichas já constituídas.",
            )}
          </p>
        </section>
        <div className="campaign-actions">
          <Link className="btn" href="/">
            {c("Retour au Fronton", "Back to the Pediment", "Volver al Frontón", "Voltar ao Frontão")}
          </Link>
          <Link className="btn secondary" href="/transmission">
            {c("Transmission", "Transmission", "Transmisión", "Transmissão")}
          </Link>
        </div>
      </div>
    </section>
  );
}

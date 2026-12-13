import Link from "@/components/lien";
import { FASCICULE_01_PDF, NOTE_POSITIONNEMENT_PDF } from "@/lib/fascicule";
import { choisir } from "@/lib/choix-langue";
import type { Langue } from "@/lib/i18n";
import "./fronton-v74.css";

/**
 * Sections éditoriales du Fronton : vitrine « Retrouver les principes » avec le
 * diptyque fondateur, puis la campagne (Manifeste → Transmission).
 *
 * Texte en JSX, choisi selon la langue de la route (`choisir`) : le français est
 * le texte de référence, l’anglais, l’espagnol et le portugais (Portugal) en
 * sont la traduction. Les renvois vers les pages déclin, Kongo–Kemet et seuil Maât–Σ sont en place ;
 * le Fascicule 01 est proposé en PDF dans la section qui clôt le Fronton
 * (`FasciculeFronton`).
 */
export function VitrineFronton({ langue }: { langue: Langue }) {
  const c = choisir(langue);
  return (
    <div
      aria-label={c(
        "Présentation du portail Les Principes Retrouvés",
        "Presentation of the Les Principes Retrouvés portal",
        "Presentación del portal Les Principes Retrouvés",
        "Apresentação do portal Les Principes Retrouvés",
      )}
      className="fronton-bottom ui-v17-vitrine"
    >
    <div className="ui-v17-vitrine-container">
    <div className="ui-v17-vitrine-copy">
    <div className="ui-v17-vitrine-eyebrow">
      {c(
        "Portail de recherche — Maât · Σ · Méthode M",
        "Research portal — Maat · Σ · Method M",
        "Portal de investigación — Maat · Σ · Método M",
        "Portal de investigação — Maat · Σ · Método M",
      )}
    </div>
    <h2 className="ui-v17-vitrine-title">
      {c("Retrouver les principes.", "Recovering the principles.", "Recuperar los principios.", "Reencontrar os princípios.")}
      <br />
      {c(
        "Reconstruire l’intelligibilité.",
        "Rebuilding intelligibility.",
        "Reconstruir la inteligibilidad.",
        "Reconstruir a inteligibilidade.",
      )}
    </h2>
    <p className="ui-v17-vitrine-lead">
      {c(
        "Depuis Brazzaville, au cœur de l’espace historique Kongo, fort d’une profondeur humaine, culturelle et civilisationnelle plurimillénaire, Les Principes Retrouvés ouvrent un chantier de reconstruction de l’intelligibilité : retrouver les principes, restituer les médiations et reconstruire les articulations qui rendent les savoirs intelligibles.",
        "From Brazzaville, at the heart of the historic Kongo space, with the strength of a multi-millennial human, cultural and civilizational depth, Les Principes Retrouvés open a project of reconstruction of intelligibility: to recover the principles, to restore the mediations and to rebuild the articulations that make knowledge intelligible.",
        "Desde Brazzaville, en el corazón del espacio histórico Kongo, y con la fuerza de una profundidad humana, cultural y civilizatoria plurimilenaria, Les Principes Retrouvés abren una obra de reconstrucción de la inteligibilidad: recuperar los principios, restituir las mediaciones y reconstruir las articulaciones que hacen inteligibles los saberes.",
        "A partir de Brazzaville, no coração do espaço histórico Kongo, e com a força de uma profundidade humana, cultural e civilizacional plurimilenar, Les Principes Retrouvés abrem um estaleiro de reconstrução da inteligibilidade: reencontrar os princípios, restituir as mediações e reconstruir as articulações que tornam os saberes inteligíveis.",
      )}
    </p>
    <div className="ui-v17-vitrine-actions">
    <Link className="ui-v17-btn-primary" href="/ouvrage">
      {c("Découvrir les ouvrages", "Discover the works", "Descubrir las obras", "Descobrir as obras")}
    </Link>
    <Link className="ui-v17-btn-secondary" href="/concepts">
      {c("Explorer les concepts", "Explore the concepts", "Explorar los conceptos", "Explorar os conceitos")}
    </Link>
    </div>
    <div className="ui-v17-vitrine-signature">
      {c(
        "Gaudéric MAMBOU — Juriste, Chercheur indépendant en épistémologie juridique",
        "Gaudéric MAMBOU — Jurist, Independent Researcher in Legal Epistemology",
        "Gaudéric MAMBOU — Jurista, Investigador independiente en epistemología jurídica",
        "Gaudéric MAMBOU — Jurista, Investigador independente em epistemologia jurídica",
      )}
    </div>
    </div>
    <aside
      aria-label={c("Le diptyque fondateur", "The founding diptych", "El díptico fundacional", "O díptico fundador")}
      className="ui-v17-vitrine-panel"
    >
    <span className="ui-v17-panel-kicker">
      {c("Le diptyque fondateur", "The founding diptych", "El díptico fundacional", "O díptico fundador")}
    </span>
    <h3>
      {c(
        "Une recherche, deux champs d’élaboration",
        "One research project, two fields of elaboration",
        "Una investigación, dos campos de elaboración",
        "Uma investigação, dois campos de elaboração",
      )}
    </h3>
    <p>
      {c(
        "Le Tome I fonde la théorie de l’intelligibilité ; le Tome II en éprouve la portée dans le champ du droit constitutionnel.",
        "Volume I lays the foundation of the theory of intelligibility; Volume II tests its scope in the field of constitutional law.",
        "El Tomo I funda la teoría de la inteligibilidad; el Tomo II pone a prueba su alcance en el ámbito del derecho constitucional.",
        "O Tomo I funda a teoria da inteligibilidade; o Tomo II põe à prova o seu alcance no campo do direito constitucional.",
      )}
    </p>
    <div className="ui-v17-panel-divider"></div>
    <div className="ui-v17-volume">
    <span className="ui-v17-volume-number">{c("TOME I", "VOLUME I", "TOMO I", "TOMO I")}</span>
    <strong>
      {c(
        "Maât — Théorie de l’intelligibilité",
        "Maat — Theory of Intelligibility",
        "Maat — Teoría de la inteligibilidad",
        "Maat — Teoria da inteligibilidade",
      )}
    </strong>
    <small>{c("Fondation théorique", "Theoretical foundation", "Fundamento teórico", "Fundação teórica")}</small>
    </div>
    <div className="ui-v17-volume">
    <span className="ui-v17-volume-number">{c("TOME II", "VOLUME II", "TOMO II", "TOMO II")}</span>
    <strong>
      {c(
        "La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel",
        "Ex Officio Referral, Self-Referral and the Positive Action of the Constitutional Judge",
        "La remisión de oficio, la autorremisión y la acción positiva del juez constitucional",
        "A remissão oficiosa, a autorremissão e a ação positiva do juiz constitucional",
      )}
    </strong>
    <small>
      {c(
        "Épreuve dans le champ du droit constitutionnel",
        "Test in the field of constitutional law",
        "Prueba en el ámbito del derecho constitucional",
        "Prova no campo do direito constitucional",
      )}
    </small>
    </div>
    <Link className="ui-v17-panel-link" href="/institution">
      {c(
        "Découvrir l’École de pensée",
        "Discover the School of Thought",
        "Descubrir la Escuela de pensamiento",
        "Descobrir a Escola de pensamento",
      )}
    </Link>
    </aside>
    </div>
    </div>
  );
}

export function CampagneFronton({ langue }: { langue: Langue }) {
  const c = choisir(langue);
  const aria = c(
    "Développements intérieurs correspondants",
    "Related in-depth developments",
    "Desarrollos interiores correspondientes",
    "Desenvolvimentos interiores correspondentes",
  );
  return (
    <div className="campaign-wrap">
    <div className="campaign-signature">
    <p><strong>Gaudéric MAMBOU</strong><br />{c("Juriste, Chercheur indépendant en épistémologie juridique", "Jurist, Independent Researcher in Legal Epistemology", "Jurista, Investigador independiente en epistemología jurídica", "Jurista, Investigador independente em epistemologia jurídica")}</p>
    <p>{c("Brazzaville — Décembre 2026", "Brazzaville — December 2026", "Brazzaville — diciembre de 2026", "Brazzaville — dezembro de 2026")}</p>
    <p><strong>{c("BRAZZAVILLE — NOUVELLE THÈBES, CITÉ DU SAVOIR", "BRAZZAVILLE — NEW THEBES, CITY OF KNOWLEDGE", "BRAZZAVILLE — NUEVA TEBAS, CIUDAD DEL SABER", "BRAZZAVILLE — NOVA TEBAS, CIDADE DO SABER")}</strong></p>
    </div>
    <div className="campaign-intro"><div className="sequence-kicker"><span className="sequence-number">01</span> {c("Le Manifeste — L’interpellation", "The Manifesto — The Summons", "El Manifiesto — La interpelación", "O Manifesto — A interpelação")}</div><h2>{c("L’HOMME NOIR N’A PAS VOCATION À RECEVOIR SEULEMENT LE SAVOIR. IL A VOCATION À EN RECONSTRUIRE LES PRINCIPES.", "THE BLACK MAN IS NOT CALLED MERELY TO RECEIVE KNOWLEDGE. HE IS CALLED TO RECONSTRUCT ITS PRINCIPLES.", "EL HOMBRE NEGRO NO TIENE LA VOCACIÓN DE RECIBIR SOLAMENTE EL SABER. TIENE LA VOCACIÓN DE RECONSTRUIR SUS PRINCIPIOS.", "O HOMEM NEGRO NÃO TEM VOCAÇÃO PARA RECEBER APENAS O SABER. TEM VOCAÇÃO PARA RECONSTRUIR OS SEUS PRINCÍPIOS.")}</h2><p className="v64-fronton-paragraph v64-paragraph-1">{c("Reconstruire les principes, c’est retrouver les fondements à partir desquels toute discipline scientifique pense son objet, établit ses relations et construit ses connaissances.", "To reconstruct the principles is to recover the foundations from which every scientific discipline conceives its object, establishes its relations and builds its knowledge.", "Reconstruir los principios es recuperar los fundamentos a partir de los cuales toda disciplina científica piensa su objeto, establece sus relaciones y construye sus conocimientos.", "Reconstruir os princípios é reencontrar os fundamentos a partir dos quais toda a disciplina científica pensa o seu objeto, estabelece as suas relações e constrói os seus conhecimentos.")}</p><p className="v64-fronton-paragraph v64-paragraph-2">{c("Cette remontée des faits aux lois, et des lois jusqu’aux principes premiers à partir desquels le réel et le droit redeviennent intelligibles, avait déjà été conceptualisée et prise en charge dans la pratique depuis Kemet, Terre de l’Homme Noir, à travers la matrice de Maât, avant d’être obscurcie par les ruptures de l’histoire et le filtrage des paradigmes dominants.", "This ascent from facts to laws, and from laws to the first principles from which the real and law become intelligible again, had already been conceptualized and carried out in practice since Kemet, Land of the Black Man, through the matrix of Maat, before being obscured by the ruptures of history and the filtering of dominant paradigms.", "Este ascenso de los hechos a las leyes, y de las leyes a los principios primeros a partir de los cuales lo real y el derecho vuelven a ser inteligibles, ya había sido conceptualizado y asumido en la práctica desde Kemet, Tierra del Hombre Negro, a través de la matriz de Maat, antes de ser oscurecido por las rupturas de la historia y el filtrado de los paradigmas dominantes.", "Esta subida dos factos às leis, e das leis aos princípios primeiros a partir dos quais o real e o direito voltam a ser inteligíveis, já tinha sido conceptualizada e assumida na prática desde Kemet, Terra do Homem Negro, através da matriz de Maat, antes de ser obscurecida pelas rupturas da história e pela filtragem dos paradigmas dominantes.")}</p><p className="v64-fronton-paragraph v64-paragraph-3">{c("Depuis Brazzaville, au cœur de l’espace historique Kongo, inscrit dans une profondeur plurimillénaire, Les Principes Retrouvés rouvrent ce chantier de portée universelle, qui ne consiste aucunement à accumuler des connaissances supplémentaires, mais à retrouver les principes, restituer les médiations et reconstruire les articulations qui rendent l’unité du savoir intelligible.", "From Brazzaville, at the heart of the historic Kongo space, rooted in a multi-millennial depth, Les Principes Retrouvés reopen this project of universal scope, which in no way consists in accumulating additional knowledge, but in recovering the principles, restoring the mediations and rebuilding the articulations that make the unity of knowledge intelligible.", "Desde Brazzaville, en el corazón del espacio histórico Kongo, inscrito en una profundidad plurimilenaria, Les Principes Retrouvés reabren esta obra de alcance universal, que no consiste en absoluto en acumular conocimientos adicionales, sino en recuperar los principios, restituir las mediaciones y reconstruir las articulaciones que hacen inteligible la unidad del saber.", "A partir de Brazzaville, no coração do espaço histórico Kongo, inscrito numa profundidade plurimilenar, Les Principes Retrouvés reabrem este estaleiro de alcance universal, que não consiste de modo algum em acumular conhecimentos suplementares, mas em reencontrar os princípios, restituir as mediações e reconstruir as articulações que tornam inteligível a unidade do saber.")}</p></div><section className="campaign-sequence v63-restored-panel" id="v63-principles-panel"><h2 className="v63-science-line">{c("La science ne commence ni par l’Occident, ni par la formalisation.", "Science begins neither with the West nor with formalization.", "La ciencia no comienza ni por Occidente ni por la formalización.", "A ciência não começa nem pelo Ocidente, nem pela formalização.")}</h2><section aria-labelledby="v31-principiel-title" className="v31-plan v31-plan-principiel">
    <p className="v31-plan-kicker">{c("I — PLAN PRINCIPIEL : MAÂT–Σ", "I — PRINCIPIAL PLANE: MAAT–Σ", "I — PLANO PRINCIPIAL: MAAT–Σ", "I — PLANO PRINCIPIAL: MAAT–Σ")}</p>
    <h3 id="v31-principiel-title">{c("Les deux principes fondamentaux de l’intelligibilité", "The two fundamental principles of intelligibility", "Los dos principios fundamentales de la inteligibilidad", "Os dois princípios fundamentais da inteligibilidade")}</h3>
    <div className="v31-fundamental-principles">
    <article className="v31-fundamental-principle">
    <h4>{c("1. Principe de généralisation ou d’unité structurelle", "1. Principle of generalization, or structural unity", "1. Principio de generalización o de unidad estructural", "1. Princípio de generalização ou de unidade estrutural")}</h4>
    <p>{c("« Toutes les échelles du réel obéissent à une même loi organique. Le dehors et le dedans, l’infiniment petit et l’infiniment grand, sont homologues par structure. »", "“All scales of the real obey one and the same organic law. The outside and the inside, the infinitely small and the infinitely large, are homologous in structure.”", "«Todas las escalas de lo real obedecen a una misma ley orgánica. El afuera y el adentro, lo infinitamente pequeño y lo infinitamente grande, son homólogos por estructura.»", "«Todas as escalas do real obedecem a uma mesma lei orgânica. O exterior e o interior, o infinitamente pequeno e o infinitamente grande, são homólogos por estrutura.»")}</p>
    </article>
    <article className="v31-fundamental-principle">
    <h4>{c("2. Principe de polarité complémentaire ou dualité", "2. Principle of complementary polarity, or duality", "2. Principio de polaridad complementaria o dualidad", "2. Princípio de polaridade complementar ou dualidade")}</h4>
    <p>{c("« Toute réalité intelligible comporte deux pôles corrélatifs (interne/externe, endogène/exogène, principe/fait), dont la saisie conjointe est nécessaire à la compréhension. »", "“Every intelligible reality comprises two correlative poles (internal/external, endogenous/exogenous, principle/fact), whose joint grasp is necessary for understanding.”", "«Toda realidad inteligible comporta dos polos correlativos (interno/externo, endógeno/exógeno, principio/hecho), cuya captación conjunta es necesaria para la comprensión.»", "«Toda a realidade inteligível comporta dois polos correlativos (interno/externo, endógeno/exógeno, princípio/facto), cuja apreensão conjunta é necessária à compreensão.»")}</p>
    </article>
    </div>
    <p aria-label={c("Proposition d’accompagnement des deux principes fondamentaux", "Accompanying proposition to the two fundamental principles", "Proposición que acompaña a los dos principios fundamentales", "Proposição que acompanha os dois princípios fundamentais")} className="v31-recognition-principle recognition-aphorism after-fundamental-principles">{c("Toute connaissance est une reconnaissance.", "All knowledge is a recognition.", "Todo conocimiento es un reconocimiento.", "Todo o conhecimento é um reconhecimento.")}</p>
    </section><nav aria-label={aria} className="v73-deep-links"><Link href="/seuil">{c("Approfondir Maât–Σ", "Explore Maat–Σ in depth", "Profundizar en Maat–Σ", "Aprofundar Maat–Σ")}</Link><Link href="/concepts">{c("Voir les concepts", "See the concepts", "Ver los conceptos", "Ver os conceitos")}</Link></nav></section><section className="campaign-sequence" id="sequence-06">
    <div className="sequence-kicker"><span className="sequence-number">03</span> {c("Le principe méthodologique", "The methodological principle", "El principio metodológico", "O princípio metodológico")}</div>
    <h2>{c("LA MÉTHODE M — LE PRINCIPE DE NON-PERTE", "METHOD M — THE NON-LOSS PRINCIPLE", "EL MÉTODO M — EL PRINCIPIO DE NO-PÉRDIDA", "O MÉTODO M — O PRINCÍPIO DA NÃO-PERDA")}</h2>
    <p className="sequence-subtitle">{c("Aucun principe n’est jamais perdu.", "No principle is ever lost.", "Ningún principio se pierde jamás.", "Nenhum princípio se perde jamais.")}</p>
    <p>{c("La dispersion ne vaut pas annihilation. L’inaccessibilité ne vaut pas inexistence. L’obscuration ne vaut pas destruction.", "Dispersion is not annihilation. Inaccessibility is not nonexistence. Obscuration is not destruction.", "La dispersión no equivale a aniquilación. La inaccesibilidad no equivale a inexistencia. La oscuridad no equivale a destrucción.", "A dispersão não equivale a aniquilação. A inacessibilidade não equivale a inexistência. A obscuração não equivale a destruição.")}</p>
    <p>{c("La Méthode M engage une remontée reconstructive : rechercher les principes, distinguer leurs manifestations, reconstruire leurs articulations et préserver ce qui peut être retrouvé.", "Method M engages a reconstructive ascent: seeking the principles, distinguishing their manifestations, rebuilding their articulations and preserving what can be recovered.", "El Método M emprende un ascenso reconstructivo: buscar los principios, distinguir sus manifestaciones, reconstruir sus articulaciones y preservar lo que puede ser recuperado.", "O Método M empreende uma subida reconstrutiva: procurar os princípios, distinguir as suas manifestações, reconstruir as suas articulações e preservar o que pode ser reencontrado.")}</p>
    <p>{c("La Non-Perte est une orientation principielle et méthodologique, non la promesse d’une récupération automatique de toute donnée ou de toute trace.", "Non-Loss is a principial and methodological orientation, not the promise of an automatic recovery of every datum or every trace.", "La No-Pérdida es una orientación principial y metodológica, no la promesa de una recuperación automática de todo dato o de toda huella.", "A Não-Perda é uma orientação principial e metodológica, não a promessa de uma recuperação automática de todo o dado ou de todo o vestígio.")}</p>
    <div className="campaign-actions"><Link className="btn" href="/concepts">{c("Explorer la méthode et les concepts", "Explore the method and the concepts", "Explorar el método y los conceptos", "Explorar o método e os conceitos")}</Link></div>
    <nav aria-label={aria} className="v73-deep-links"><Link href="/note-epistemologique">{c("Développer la Méthode M", "Develop Method M", "Desarrollar el Método M", "Desenvolver o Método M")}</Link><Link href="/concepts">{c("Explorer les concepts", "Explore the concepts", "Explorar los conceptos", "Explorar os conceitos")}</Link></nav></section><section className="campaign-sequence v62-sequence" id="v62-maat-functional-sequence"><div className="sequence-kicker"><span className="sequence-number">04</span> {c("Le déploiement fonctionnel", "The functional deployment", "El despliegue funcional", "O desdobramento funcional")}</div><h2>{c("LA CHAÎNE FONCTIONNELLE DE MAÂT ET SA DYNAMIQUE OPPOSÉE : ISFET", "THE FUNCTIONAL CHAIN OF MAAT AND ITS OPPOSING DYNAMIC: ISFET", "LA CADENA FUNCIONAL DE MAAT Y SU DINÁMICA OPUESTA: ISFET", "A CADEIA FUNCIONAL DE MAAT E A SUA DINÂMICA OPOSTA: ISFET")}</h2><p className="sequence-subtitle">{c("De la dégradation de l’ordre à sa restauration.", "From the degradation of order to its restoration.", "De la degradación del orden a su restauración.", "Da degradação da ordem à sua restauração.")}</p><p>{c("La matrice distingue deux dynamiques complémentaires : le processus de dégradation de l’ordre et la chaîne fonctionnelle de sa restauration. Isfet désigne ici le terme de la dynamique de désordre ; il constitue le vis-à-vis de Maât dans cette présentation.", "The matrix distinguishes two complementary dynamics: the process of degradation of order and the functional chain of its restoration. Isfet here designates the end point of the dynamic of disorder; in this presentation it stands as the counterpart of Maat.", "La matriz distingue dos dinámicas complementarias: el proceso de degradación del orden y la cadena funcional de su restauración. Isfet designa aquí el término de la dinámica de desorden; constituye el correlato de Maat en esta presentación.", "A matriz distingue duas dinâmicas complementares: o processo de degradação da ordem e a cadeia funcional da sua restauração. Isfet designa aqui o termo da dinâmica de desordem; constitui o contraponto de Maat nesta apresentação.")}</p><div className="grid maat-functional-pair">
    <article className="card"><div className="tag">{c("DYNAMIQUE DE DÉGRADATION — ISFET", "DYNAMIC OF DEGRADATION — ISFET", "DINÁMICA DE DEGRADACIÓN — ISFET", "DINÂMICA DE DEGRADAÇÃO — ISFET")}</div><h4>{c("De l’atteinte à la désorganisation", "From the injury to disorganization", "De la lesión a la desorganización", "Da ofensa à desorganização")}</h4><div className="equation">{c("Injustice → Incorrection → Dysfonctionnement → Désordre → Isfet", "Injustice → Incorrectness → Dysfunction → Disorder → Isfet", "Injusticia → Incorrección → Disfunción → Desorden → Isfet", "Injustiça → Incorreção → Disfuncionamento → Desordem → Isfet")}</div><p>{c("Cette séquence décrit l’enchaînement par lequel l’atteinte à l’ordre se prolonge en défaut de correction, puis en dysfonctionnement et en désordre.", "This sequence describes the chain by which the injury to order extends into a failure of correction, then into dysfunction and disorder.", "Esta secuencia describe el encadenamiento por el cual la lesión del orden se prolonga en defecto de corrección, luego en disfunción y en desorden.", "Esta sequência descreve o encadeamento pelo qual a ofensa à ordem se prolonga em falta de correção, depois em disfuncionamento e em desordem.")}</p></article>
    <article className="card"><div className="tag">{c("CHAÎNE FONCTIONNELLE — MAÂT", "FUNCTIONAL CHAIN — MAAT", "CADENA FUNCIONAL — MAAT", "CADEIA FUNCIONAL — MAAT")}</div><h4>{c("De la mise en œuvre à la restauration", "From implementation to restoration", "De la puesta en práctica a la restauración", "Da execução à restauração")}</h4><div className="equation">{c("Maât → Ir Maât → Oupet → Serekh → Restauration de l’ordre", "Maat → Ir Maat → Oupet → Serekh → Restoration of order", "Maat → Ir Maat → Oupet → Serekh → Restauración del orden", "Maat → Ir Maat → Oupet → Serekh → Restauração da ordem")}</div><ul><li><strong>{c("Maât :", "Maat:", "Maat:", "Maat:")}</strong> {c("principe constitutif de l’ordre juste, de la vérité, de la rectitude et de la cohérence.", "constitutive principle of just order, truth, rectitude and coherence.", "principio constitutivo del orden justo, de la verdad, de la rectitud y de la coherencia.", "princípio constitutivo da ordem justa, da verdade, da retidão e da coerência.")}</li><li><strong>{c("Ir Maât :", "Ir Maat:", "Ir Maat:", "Ir Maat:")}</strong> {c("mise en pratique du principe.", "putting the principle into practice.", "puesta en práctica del principio.", "colocação do princípio em prática.")}</li><li><strong>{c("Oupet :", "Oupet:", "Oupet:", "Oupet:")}</strong> {c("mission ou charge fonctionnelle à laquelle se rattache une responsabilité.", "mission or functional office to which a responsibility is attached.", "misión o cargo funcional al que se vincula una responsabilidad.", "missão ou encargo funcional a que se associa uma responsabilidade.")}</li><li><strong>{c("Serekh :", "Serekh:", "Serekh:", "Serekh:")}</strong> {c("fonction de prise en charge du tort et de redressement en vue de restaurer l’ordre atteint.", "function of taking charge of the wrong and of redress, with a view to restoring the order that has been injured.", "función de hacerse cargo del daño y de rectificación con vistas a restaurar el orden lesionado.", "função de tomada a cargo do dano e de reparação com vista a restaurar a ordem ofendida.")}</li></ul></article>
    </div><nav aria-label={aria} className="v73-deep-links"><Link href="/seuil">{c("Lire le développement sur Maât", "Read the development on Maat", "Leer el desarrollo sobre Maat", "Ler o desenvolvimento sobre Maat")}</Link></nav></section><section className="campaign-sequence v63-restored-panel" id="v63-crgi-panel"><section aria-labelledby="v31-crgi-title" className="v31-plan v31-plan-genetique">
    <p className="v31-plan-kicker">{c("II — PLAN GÉNÉTIQUE", "II — GENETIC PLANE", "II — PLANO GENÉTICO", "II — PLANO GENÉTICO")}</p>
    <h3 className="v25-fronton-chain-title" id="v31-crgi-title">{c("La Chaîne Reconstructive de la Genèse de l’Intelligibilité", "The Reconstructive Chain of the Genesis of Intelligibility", "La Cadena Reconstructiva de la Génesis de la Inteligibilidad", "A Cadeia Reconstrutiva da Génese da Inteligibilidade")}</h3>
    <p className="v31-plan-subtitle">{c("Cycle de Reconstitution Génétique de l’Intelligibilité (CRGI)", "Genetic Reconstitution Cycle of Intelligibility (CRGI)", "Ciclo de Reconstitución Genética de la Inteligibilidad (CRGI)", "Ciclo de Reconstituição Genética da Inteligibilidade (CRGI)")}</p>
    <ol className="v31-crgi-steps">
    <li>{c("Phénomène", "Phenomenon", "Fenómeno", "Fenómeno")}</li>
    <li>{c("Saisie de la relation", "Grasping the relation", "Captación de la relación", "Apreensão da relação")}</li>
    <li>{c("Interprétation", "Interpretation", "Interpretación", "Interpretação")}</li>
    <li>{c("Détermination", "Determination", "Determinación", "Determinação")}</li>
    <li>{c("Symbolisation", "Symbolization", "Simbolización", "Simbolização")}</li>
    <li>{c("Formalisation", "Formalization", "Formalización", "Formalização")}</li>
    </ol>
    <p className="v31-principle">{c("La formalisation n’est pas l’origine de l’intelligibilité. Elle intervient dans cette chaîne après la symbolisation, science de l’unité, longtemps ignorée ou marginalisée dans certains cadres dominants de la pensée occidentale.", "Formalization is not the origin of intelligibility. In this chain it comes after symbolization, the science of unity, long ignored or marginalized in certain dominant frameworks of Western thought.", "La formalización no es el origen de la inteligibilidad. Interviene en esta cadena después de la simbolización, ciencia de la unidad, durante mucho tiempo ignorada o marginada en ciertos marcos dominantes del pensamiento occidental.", "A formalização não é a origem da inteligibilidade. Intervém nesta cadeia depois da simbolização, ciência da unidade, durante muito tempo ignorada ou marginalizada em certos quadros dominantes do pensamento ocidental.")}</p>
    </section><nav aria-label={aria} className="v73-deep-links"><Link href="/note-epistemologique">{c("Lire la genèse et ses opérations", "Read the genesis and its operations", "Leer la génesis y sus operaciones", "Ler a génese e as suas operações")}</Link><Link href="/concepts">{c("Explorer la CRGI", "Explore the CRGI", "Explorar el CRGI", "Explorar o CRGI")}</Link></nav></section><section className="campaign-sequence" id="sequence-02">
    <div className="sequence-kicker"><span className="sequence-number">05</span> {c("Le diagnostic", "The diagnosis", "El diagnóstico", "O diagnóstico")}</div>
    <h2>{c("LE DÉCLIN ANNONCÉ DE L’OCCIDENT", "THE ANNOUNCED DECLINE OF THE WEST", "EL DECLIVE ANUNCIADO DE OCCIDENTE", "O DECLÍNIO ANUNCIADO DO OCIDENTE")}</h2>
    <p className="sequence-subtitle">{c("Quand la différenciation cesse de reconstruire l’unité.", "When differentiation ceases to rebuild unity.", "Cuando la diferenciación deja de reconstruir la unidad.", "Quando a diferenciação deixa de reconstruir a unidade.")}</p>
    <p>{c("Le déclin ne commence pas nécessairement par le manque de moyens. Il commence également, comme c’est le cas présent, lorsque la différenciation cesse de reconstruire l’unité.", "Decline does not necessarily begin with a lack of means. It also begins, as is the case today, when differentiation ceases to rebuild unity.", "El declive no comienza necesariamente por la falta de medios. Comienza también, como ocurre en el caso presente, cuando la diferenciación deja de reconstruir la unidad.", "O declínio não começa necessariamente pela falta de meios. Começa também, como é o caso presente, quando a diferenciação deixa de reconstruir a unidade.")}</p>
    <p>{c("Les systèmes contemporains, qui avaient gagné en complexité opératoire, ont perdu en intelligibilité structurelle. La différenciation s’est alors prolongée en segmentation, favorisant la fragmentation, compromettant les articulations et conduisant à une perte progressive de l’intelligibilité commune, jusqu’à la désorientation et à une dégradation organique devenue irrémédiable.", "Contemporary systems, which had gained in operational complexity, have lost in structural intelligibility. Differentiation then extended into segmentation, favouring fragmentation, compromising the articulations and leading to a progressive loss of common intelligibility, up to disorientation and an organic degradation that has become irremediable.", "Los sistemas contemporáneos, que habían ganado en complejidad operativa, han perdido en inteligibilidad estructural. La diferenciación se prolongó entonces en segmentación, favoreciendo la fragmentación, comprometiendo las articulaciones y conduciendo a una pérdida progresiva de la inteligibilidad común, hasta la desorientación y una degradación orgánica que se ha vuelto irremediable.", "Os sistemas contemporâneos, que tinham ganho em complexidade operatória, perderam em inteligibilidade estrutural. A diferenciação prolongou-se então em segmentação, favorecendo a fragmentação, comprometendo as articulações e conduzindo a uma perda progressiva da inteligibilidade comum, até à desorientação e a uma degradação orgânica que se tornou irremediável.")}</p>
    <p>{c("L’inertie et l’involution constituent dès lors des dynamiques associées à ce processus.", "Inertia and involution thus constitute dynamics associated with this process.", "La inercia y la involución constituyen, desde entonces, dinámicas asociadas a este proceso.", "A inércia e a involução constituem, a partir daí, dinâmicas associadas a este processo.")}</p>
    <p>{c("D’où l’inexorabilité de la relève civilisationnelle.", "Hence the inexorability of the civilizational succession.", "De ahí la inexorabilidad del relevo civilizatorio.", "Daí a inexorabilidade da sucessão civilizacional.")}</p>
    <p>{c("Le passage du témoin ne relève donc plus d’une simple interrogation prospective : il marque l’ouverture d’un nouveau cycle civilisationnel et pose la question de la matrice appelée à porter la reconstruction de l’unité.", "The passing of the baton is therefore no longer a mere matter of prospective inquiry: it marks the opening of a new civilizational cycle and raises the question of the matrix called upon to carry the reconstruction of unity.", "El traspaso del testigo ya no depende, por tanto, de una simple interrogación prospectiva: marca la apertura de un nuevo ciclo civilizatorio y plantea la cuestión de la matriz llamada a sostener la reconstrucción de la unidad.", "A passagem do testemunho já não decorre, portanto, de uma simples interrogação prospetiva: marca a abertura de um novo ciclo civilizacional e coloca a questão da matriz chamada a suportar a reconstrução da unidade.")}</p>
    <div className="campaign-actions"><Link className="btn" href="/declin">{c("Lire l’article : Le Déclin annoncé de l’Occident", "Read the article: The Announced Decline of the West", "Leer el artículo: El declive anunciado de Occidente", "Ler o artigo: O declínio anunciado do Ocidente")}</Link></div>
    <nav aria-label={aria} className="v73-deep-links"><Link href="/declin">{c("Lire l’article intégral : Le Déclin annoncé de l’Occident", "Read the full article: The Announced Decline of the West", "Leer el artículo íntegro: El declive anunciado de Occidente", "Ler o artigo integral: O declínio anunciado do Ocidente")}</Link></nav></section><section className="campaign-sequence" id="sequence-04">
    <div className="sequence-kicker"><span className="sequence-number">06</span> {c("La réponse principielle", "The principial response", "La respuesta principial", "A resposta principial")}</div>
    <h2>{c("MAÂT — LA RECONSTRUCTION DES PRINCIPES", "MAAT — THE RECONSTRUCTION OF PRINCIPLES", "MAAT — LA RECONSTRUCCIÓN DE LOS PRINCIPIOS", "MAAT — A RECONSTRUÇÃO DOS PRINCÍPIOS")}</h2>
    <p className="sequence-subtitle">{c("Retrouver le principe d’intelligibilité derrière la diversité des manifestations.", "Recovering the principle of intelligibility behind the diversity of manifestations.", "Recuperar el principio de inteligibilidad tras la diversidad de las manifestaciones.", "Reencontrar o princípio de inteligibilidade por detrás da diversidade das manifestações.")}</p>
    <p>{c("Maât est mobilisée comme principe d’intelligibilité et de reconstruction. Elle fournit le point d’appui à partir duquel la pensée peut rechercher la rectitude des relations, la cohérence des articulations et les conditions qui rendent un ensemble intelligible.", "Maat is mobilized as a principle of intelligibility and of reconstruction. It provides the foothold from which thought can seek the rectitude of relations, the coherence of articulations and the conditions that make a whole intelligible.", "Maat se moviliza como principio de inteligibilidad y de reconstrucción. Proporciona el punto de apoyo a partir del cual el pensamiento puede buscar la rectitud de las relaciones, la coherencia de las articulaciones y las condiciones que hacen inteligible un conjunto.", "Maat é mobilizada como princípio de inteligibilidade e de reconstrução. Fornece o ponto de apoio a partir do qual o pensamento pode procurar a retidão das relações, a coerência das articulações e as condições que tornam inteligível um conjunto.")}</p>
    <p>{c("Il ne s’agit ni de réduire Maât à une référence décorative, ni de projeter rétrospectivement sur les sources anciennes les catégories contemporaines de l’épistémologie. Le travail consiste à reconstruire avec prudence la portée principielle de cet héritage.", "The aim is neither to reduce Maat to a decorative reference, nor to project retrospectively onto ancient sources the contemporary categories of epistemology. The task is to reconstruct with caution the principial scope of this heritage.", "No se trata ni de reducir Maat a una referencia decorativa, ni de proyectar retrospectivamente sobre las fuentes antiguas las categorías contemporáneas de la epistemología. El trabajo consiste en reconstruir con prudencia el alcance principial de esta herencia.", "Não se trata nem de reduzir Maat a uma referência decorativa, nem de projetar retrospetivamente sobre as fontes antigas as categorias contemporâneas da epistemologia. O trabalho consiste em reconstruir com prudência o alcance principial desta herança.")}</p>
    <nav aria-label={aria} className="v73-deep-links"><Link href="/seuil">{c("Approfondir le fondement principiel", "Explore the principial foundation in depth", "Profundizar en el fundamento principial", "Aprofundar o fundamento principial")}</Link></nav></section><section className="campaign-sequence" id="sequence-05">
    <div className="sequence-kicker"><span className="sequence-number">07</span> {c("La matrice", "The matrix", "La matriz", "A matriz")}</div>
    <h2>{c("Σ — FORMALISER L’ARCHITECTURE DE L’INTELLIGIBILITÉ", "Σ — FORMALIZING THE ARCHITECTURE OF INTELLIGIBILITY", "Σ — FORMALIZAR LA ARQUITECTURA DE LA INTELIGIBILIDAD", "Σ — FORMALIZAR A ARQUITETURA DA INTELIGIBILIDADE")}</h2>
    <p className="sequence-subtitle">{c("Une unité structurelle qui intègre les différences sans les abolir.", "A structural unity that integrates differences without abolishing them.", "Una unidad estructural que integra las diferencias sin abolirlas.", "Uma unidade estrutural que integra as diferenças sem as abolir.")}</p>
    <p>{c("Σ formalise l’architecture structurelle de l’intelligibilité. La matrice Maât–Σ constitue le centre doctrinal des Principes Retrouvés : elle permet de penser ensemble l’unité structurelle, la différenciation (π₁) et la corrélation (π₂).", "Σ formalizes the structural architecture of intelligibility. The Maat–Σ matrix is the doctrinal centre of Les Principes Retrouvés: it makes it possible to think together structural unity, differentiation (π₁) and correlation (π₂).", "Σ formaliza la arquitectura estructural de la inteligibilidad. La matriz Maat–Σ constituye el centro doctrinal de Les Principes Retrouvés: permite pensar conjuntamente la unidad estructural, la diferenciación (π₁) y la correlación (π₂).", "Σ formaliza a arquitetura estrutural da inteligibilidade. A matriz Maat–Σ constitui o centro doutrinal de Les Principes Retrouvés: permite pensar em conjunto a unidade estrutural, a diferenciação (π₁) e a correlação (π₂).")}</p>
    <p>{c("La différenciation rend les déterminations discernables ; la corrélation reconstruit les rapports qui les articulent. Lorsque la différenciation n’est plus corrélée, elle peut conduire à la parcellisation, à l’émiettement ou au morcellement.", "Differentiation makes determinations discernible; correlation rebuilds the relations that articulate them. When differentiation is no longer correlated, it may lead to parcelling, crumbling or fragmentation.", "La diferenciación hace discernibles las determinaciones; la correlación reconstruye las relaciones que las articulan. Cuando la diferenciación deja de estar correlacionada, puede conducir a la parcelación, a la desmenuzación o al fraccionamiento.", "A diferenciação torna discerníveis as determinações; a correlação reconstrói as relações que as articulam. Quando a diferenciação deixa de estar correlacionada, pode conduzir à parcelização, à pulverização ou ao fracionamento.")}</p>
    <p>{c("La Pyramide Maât–Σ demeure le visuel doctrinal de référence. Sa structure n’est ni remplacée ni redessinée.", "The Maat–Σ Pyramid remains the reference doctrinal visual. Its structure is neither replaced nor redrawn.", "La Pirámide Maat–Σ sigue siendo el visual doctrinal de referencia. Su estructura no se sustituye ni se redibuja.", "A Pirâmide Maat–Σ continua a ser o visual doutrinal de referência. A sua estrutura não é substituída nem redesenhada.")}</p>
    <div className="campaign-actions"><a className="btn" href="/v16/pyramide-maat-sigma.webp" target="_blank" rel="noopener">{c("Voir la Pyramide Maât–Σ", "View the Maat–Σ Pyramid", "Ver la Pirámide Maat–Σ", "Ver a Pirâmide Maat–Σ")}</a><Link className="btn secondary" href="/concepts">{c("Explorer les concepts", "Explore the concepts", "Explorar los conceptos", "Explorar os conceitos")}</Link></div>
    <nav aria-label={aria} className="v73-deep-links"><Link href="/note-epistemologique">{c("Consulter la formalisation de Σ", "Consult the formalization of Σ", "Consultar la formalización de Σ", "Consultar a formalização de Σ")}</Link><Link href="/concepts">{c("Explorer les concepts", "Explore the concepts", "Explorar los conceptos", "Explorar os conceitos")}</Link></nav></section><section className="campaign-sequence" id="sequence-07">
    <div className="sequence-kicker"><span className="sequence-number">08</span> {c("L’ouverture", "The opening", "La apertura", "A abertura")}</div>
    <h2>{c("LA SCIENCE MÉTAMODERNE", "METAMODERN SCIENCE", "LA CIENCIA METAMODERNA", "A CIÊNCIA METAMODERNA")}</h2>
    <p className="sequence-subtitle">{c("Reconstruire les conditions communes d’intelligibilité sans confondre les savoirs.", "Rebuilding the common conditions of intelligibility without confusing the fields of knowledge.", "Reconstruir las condiciones comunes de inteligibilidad sin confundir los saberes.", "Reconstruir as condições comuns de inteligibilidade sem confundir os saberes.")}</p>
    <p>{c("La Science Métamoderne désigne un chantier de reconstruction de l’intelligibilité : retrouver les principes, les relations, les médiations et les opérations qui rendent les connaissances intelligibles et articulables.", "Metamodern Science designates a project of reconstruction of intelligibility: recovering the principles, relations, mediations and operations that make knowledge intelligible and articulable.", "La Ciencia Metamoderna designa una obra de reconstrucción de la inteligibilidad: recuperar los principios, las relaciones, las mediaciones y las operaciones que hacen inteligibles y articulables los conocimientos.", "A Ciência Metamoderna designa um estaleiro de reconstrução da inteligibilidade: reencontrar os princípios, as relações, as mediações e as operações que tornam os conhecimentos inteligíveis e articuláveis.")}</p>
    <p>{c("Elle ne se réduit ni à la juxtaposition des disciplines ni à leur fusion. Les sciences conservent leurs objets, leurs méthodes et leurs exigences propres ; la recherche porte sur les conditions structurelles permettant de rapporter leurs résultats à une intelligibilité commune.", "It is reducible neither to the juxtaposition of disciplines nor to their fusion. The sciences retain their own objects, methods and requirements; the research concerns the structural conditions that make it possible to relate their results to a common intelligibility.", "No se reduce ni a la yuxtaposición de las disciplinas ni a su fusión. Las ciencias conservan sus objetos, sus métodos y sus exigencias propias; la investigación versa sobre las condiciones estructurales que permiten referir sus resultados a una inteligibilidad común.", "Não se reduz nem à justaposição das disciplinas nem à sua fusão. As ciências conservam os seus objetos, os seus métodos e as suas exigências próprias; a investigação incide sobre as condições estruturais que permitem reportar os seus resultados a uma inteligibilidade comum.")}</p>
    <p>{c("L’Organon en constitue l’armature de travail : il organise le programme de recherche et de reconstruction, qui reste à expliciter, à éprouver et à approfondir.", "The Organon constitutes its working framework: it organizes the programme of research and reconstruction, which remains to be made explicit, tested and deepened.", "El Organon constituye su armazón de trabajo: organiza el programa de investigación y de reconstrucción, que queda por explicitar, poner a prueba y profundizar.", "O Organon constitui a sua armação de trabalho: organiza o programa de investigação e de reconstrução, que resta explicitar, pôr à prova e aprofundar.")}</p>
    <div className="v25-fronton-science v31-three-plans">
    <p className="v25-fronton-thesis">{c("La science ne commence ni par l’Occident, ni par la formalisation.", "Science begins neither with the West nor with formalization.", "La ciencia no comienza ni por Occidente ni por la formalización.", "A ciência não começa nem pelo Ocidente, nem pela formalização.")}</p>
    <aside aria-label={c("Chantier Kemet-Kongo", "Kemet–Kongo project", "Obra Kemet-Kongo", "Estaleiro Kemet-Kongo")} className="v33-kemet-kongo-bridge">
    <p className="v33-kemet-kongo-label">{c("CHANTIER CIVILISATIONNEL", "CIVILIZATIONAL PROJECT", "OBRA CIVILIZATORIA", "ESTALEIRO CIVILIZACIONAL")}</p>
    <h3>KEMET-KONGO</h3>
    <p>{c("Reconstruction des articulations civilisationnelles entre l’espace historique Kongo et les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie.", "Reconstruction of the civilizational articulations between the historic Kongo space and the Kemetic centres of Thebes, Memphis and Alexandria.", "Reconstrucción de las articulaciones civilizatorias entre el espacio histórico Kongo y los focos kemíticos de Tebas, Menfis y Alejandría.", "Reconstrução das articulações civilizacionais entre o espaço histórico Kongo e os focos kemíticos de Tebas, de Mênfis e de Alexandria.")}</p>
    <p className="v34-cite-extension">{c("La Cité du Savoir ou la Nouvelle Thèbes en prolongent l’horizon de construction.", "The City of Knowledge, or the New Thebes, extends its horizon of construction.", "La Ciudad del Saber o la Nueva Tebas prolongan su horizonte de construcción.", "A Cidade do Saber ou a Nova Tebas prolongam o seu horizonte de construção.")}</p>
    </aside>
    <aside aria-label={c("Rupture métrologique", "Metrological rupture", "Ruptura metrológica", "Rutura metrológica")} className="v65-metrology-break"><p className="v65-break-kicker">{c("LA RUPTURE ÉPISTÉMOLOGIQUE", "THE EPISTEMOLOGICAL RUPTURE", "LA RUPTURA EPISTEMOLÓGICA", "A RUTURA EPISTEMOLÓGICA")}</p><h3>{c("L’ACTE DE DÉCÈS DU MONOPOLE DE LA MESURE INSTRUMENTALE", "THE DEATH CERTIFICATE OF THE MONOPOLY OF INSTRUMENTAL MEASUREMENT", "EL ACTA DE DEFUNCIÓN DEL MONOPOLIO DE LA MEDIDA INSTRUMENTAL", "A CERTIDÃO DE ÓBITO DO MONOPÓLIO DA MEDIDA INSTRUMENTAL")}</h3><p>{c("Une grandeur n’est pas nécessairement une quantité. La mesure instrumentale ne peut prétendre détenir, à elle seule, le monopole de la détermination du mesurable.", "A magnitude is not necessarily a quantity. Instrumental measurement cannot claim to hold, on its own, the monopoly of the determination of the measurable.", "Una magnitud no es necesariamente una cantidad. La medida instrumental no puede pretender detentar, por sí sola, el monopolio de la determinación de lo medible.", "Uma grandeza não é necessariamente uma quantidade. A medida instrumental não pode pretender deter, por si só, o monopólio da determinação do mensurável.")}</p><p className="v65-break-clarification">{c("Cette rupture ne signifie pas l’abolition des sciences expérimentales ; elle met en cause le monopole épistémique de la mesure instrumentale.", "This rupture does not mean the abolition of the experimental sciences; it calls into question the epistemic monopoly of instrumental measurement.", "Esta ruptura no significa la abolición de las ciencias experimentales; cuestiona el monopolio epistémico de la medida instrumental.", "Esta rutura não significa a abolição das ciências experimentais; põe em causa o monopólio epistémico da medida instrumental.")}</p></aside>
    <section aria-labelledby="v31-reconstruction-title" className="v31-plan v31-plan-reconstructif">
    <p className="v31-plan-kicker">{c("III — PLAN RECONSTRUCTIF ET MÉTAMODERNE", "III — RECONSTRUCTIVE AND METAMODERN PLANE", "III — PLANO RECONSTRUCTIVO Y METAMODERNO", "III — PLANO RECONSTRUTIVO E METAMODERNO")}</p>
    <h3 id="v31-reconstruction-title">{c("Examen et reconstruction du savoir", "Examination and reconstruction of knowledge", "Examen y reconstrucción del saber", "Exame e reconstrução do saber")}</h3>
    <p className="v31-plan-description">{c("Le Référentiel d’Intelligibilité (R) constitue la projection opératoire de l’Architecture Préalable d’Intelligibilité dans l’exercice de la recherche. Il oriente l’examen du savoir disponible (K) ; leur confrontation fait apparaître l’écart structurel Δ(R,K), que la Méthode M travaille dans la reconstruction vers K′.", "The Frame of Reference of Intelligibility (R) is the operative projection of the Prior Architecture of Intelligibility into the practice of research. It guides the examination of available knowledge (K); their confrontation brings out the structural gap Δ(R,K), on which Method M works in the reconstruction towards K′.", "El Referencial de Inteligibilidad (R) constituye la proyección operativa de la Arquitectura Previa de Inteligibilidad en el ejercicio de la investigación. Orienta el examen del saber disponible (K); su confrontación hace aparecer la brecha estructural Δ(R,K), que el Método M trabaja en la reconstrucción hacia K′.", "O Referencial de Inteligibilidade (R) constitui a projeção operatória da Arquitetura Prévia da Inteligibilidade no exercício da investigação. Orienta o exame do saber disponível (K); a sua confrontação faz surgir o desvio estrutural Δ(R,K), que o Método M trabalha na reconstrução para K′.")}</p>
    <div className="v31-operational-formula">A → R → K → Δ(R,K) → M → K′</div>
    <p className="v31-plan-subtitle">{c("Mouvement reconstructif : K → M → K′ → Σ", "Reconstructive movement: K → M → K′ → Σ", "Movimiento reconstructivo: K → M → K′ → Σ", "Movimento reconstrutivo: K → M → K′ → Σ")}</p>
    </section><p className="v25-fronton-chain">{c("Manifestation → Référentiel → Mesure de cohérence → Structure génératrice", "Manifestation → Frame of Reference → Measure of coherence → Generative structure", "Manifestación → Referencial → Medida de coherencia → Estructura generadora", "Manifestação → Referencial → Medida de coerência → Estrutura geradora")}</p>
    <p className="v25-fronton-question">{c("Qui fixe les frontières du mesurable ?", "Who sets the boundaries of the measurable?", "¿Quién fija las fronteras de lo medible?", "Quem fixa as fronteiras do mensurável?")}</p>
    </div><nav aria-label={aria} className="v73-deep-links"><Link href="/note-epistemologique">{c("Lire la Note épistémologique", "Read the Epistemological Note", "Leer la Nota epistemológica", "Ler a Nota epistemológica")}</Link><Link href="/kongo-kemet">{c("Examiner le chantier Kongo–Kemet", "Examine the Kongo–Kemet project", "Examinar la obra Kongo–Kemet", "Examinar o estaleiro Kongo–Kemet")}</Link></nav></section><section className="campaign-sequence" id="sequence-08">
    <div className="sequence-kicker"><span className="sequence-number">09</span> {c("Le diptyque", "The diptych", "El díptico", "O díptico")}</div>
    <h2>{c("LES OUVRAGES FONDATEURS", "THE FOUNDING WORKS", "LAS OBRAS FUNDACIONALES", "AS OBRAS FUNDADORAS")}</h2>
    <p className="sequence-subtitle">{c("Un diptyque : fonder théoriquement, puis éprouver juridiquement.", "A diptych: to found theoretically, then to test juridically.", "Un díptico: fundar teóricamente y después poner a prueba jurídicamente.", "Um díptico: fundar teoricamente, depois pôr à prova juridicamente.")}</p>
    <div className="diptych-grid">
    <article className="diptych-card diptych-foundation">
    <div className="tag">{c("TOME I — FONDATION ÉPISTÉMOLOGIQUE", "VOLUME I — EPISTEMOLOGICAL FOUNDATION", "TOMO I — FUNDAMENTO EPISTEMOLÓGICO", "TOMO I — FUNDAÇÃO EPISTEMOLÓGICA")}</div>
    <h3>{c("Les Principes Retrouvés — Maât : théorie de l’intelligibilité", "Les Principes Retrouvés — Maat: Theory of Intelligibility", "Les Principes Retrouvés — Maat: teoría de la inteligibilidad", "Les Principes Retrouvés — Maat: teoria da inteligibilidade")}</h3>
    <p>{c("Le Tome I établit le socle théorique : Maât comme principe d’intelligibilité, la formalisation Σ, l’architecture préalable, la genèse de la connaissance et les conditions d’une reconstruction structurelle.", "Volume I establishes the theoretical foundation: Maat as a principle of intelligibility, the formalization Σ, the prior architecture, the genesis of knowledge and the conditions of a structural reconstruction.", "El Tomo I establece el cimiento teórico: Maat como principio de inteligibilidad, la formalización Σ, la arquitectura previa, la génesis del conocimiento y las condiciones de una reconstrucción estructural.", "O Tomo I estabelece o alicerce teórico: Maat como princípio de inteligibilidade, a formalização Σ, a arquitetura prévia, a génese do conhecimento e as condições de uma reconstrução estrutural.")}</p>
    <p className="diptych-role">{c("Il fonde la matrice principielle et l’architecture de l’intelligibilité.", "It founds the principial matrix and the architecture of intelligibility.", "Funda la matriz principial y la arquitectura de la inteligibilidad.", "Funda a matriz principial e a arquitetura da inteligibilidade.")}</p>
    <div className="campaign-actions"><Link className="btn" href="/ouvrage/tome-i">{c("Découvrir le Tome I", "Discover Volume I", "Descubrir el Tomo I", "Descobrir o Tomo I")}</Link></div>
    </article>
    <article className="diptych-card diptych-application">
    <div className="tag">{c("TOME II — ÉPREUVE JURIDIQUE", "VOLUME II — JURIDICAL TEST", "TOMO II — PRUEBA JURÍDICA", "TOMO II — PROVA JURÍDICA")}</div>
    <h3>{c("La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel", "Ex Officio Referral, Self-Referral and the Positive Action of the Constitutional Judge", "La remisión de oficio, la autorremisión y la acción positiva del juez constitucional", "A remissão oficiosa, a autorremissão e a ação positiva do juiz constitucional")}</h3>
    <p>{c("Le Tome II confronte la capacité reconstructive des principes au champ du droit constitutionnel, à partir d’expériences juridictionnelles et d’une théorie de la proactivité judiciaire encadrée.", "Volume II confronts the reconstructive capacity of the principles with the field of constitutional law, drawing on jurisdictional experiences and a theory of framed judicial proactivity.", "El Tomo II confronta la capacidad reconstructiva de los principios con el ámbito del derecho constitucional, a partir de experiencias jurisdiccionales y de una teoría de la proactividad judicial encuadrada.", "O Tomo II confronta a capacidade reconstrutiva dos princípios com o campo do direito constitucional, a partir de experiências jurisdicionais e de uma teoria da proatividade judicial enquadrada.")}</p>
    <p className="diptych-role">{c("Il met à l’épreuve la portée de la fondation dans un domaine juridique déterminé.", "It tests the scope of the foundation in a determinate legal domain.", "Pone a prueba el alcance del fundamento en un ámbito jurídico determinado.", "Põe à prova o alcance da fundação num domínio jurídico determinado.")}</p>
    <div className="campaign-actions"><Link className="btn secondary" href="/ouvrage/tome-ii">{c("Découvrir le Tome II", "Discover Volume II", "Descubrir el Tomo II", "Descobrir o Tomo II")}</Link></div>
    </article>
    </div>
    <p>{c("Le Tome I constitue le fondement théorique ; le Tome II en éprouve la portée dans le champ juridique. Leur ordre de présentation rend visible cette relation sans confondre leurs objets respectifs.", "Volume I constitutes the theoretical foundation; Volume II tests its scope in the legal field. Their order of presentation makes this relation visible without confusing their respective objects.", "El Tomo I constituye el fundamento teórico; el Tomo II pone a prueba su alcance en el campo jurídico. Su orden de presentación hace visible esta relación sin confundir sus respectivos objetos.", "O Tomo I constitui o fundamento teórico; o Tomo II põe à prova o seu alcance no campo jurídico. A sua ordem de apresentação torna visível esta relação sem confundir os respetivos objetos.")}</p>
    </section><section className="campaign-sequence" id="sequence-09">
    <div className="sequence-kicker"><span className="sequence-number">10</span> {c("Le locus Kongo", "The Kongo locus", "El locus Kongo", "O locus Kongo")}</div>
    <p className="kongo-hook"><strong>{c("LE XIVe SIÈCLE DATE UN ROYAUME. IL NE DATE PAS LA NAISSANCE DE L’ESPACE KONGO.", "THE FOURTEENTH CENTURY DATES A KINGDOM. IT DOES NOT DATE THE BIRTH OF THE KONGO SPACE.", "EL SIGLO XIV FECHA UN REINO. NO FECHA EL NACIMIENTO DEL ESPACIO KONGO.", "O SÉCULO XIV DATA UM REINO. NÃO DATA O NASCIMENTO DO ESPAÇO KONGO.")}</strong></p><p>{c("La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne marque pas le commencement de l’histoire humaine et matérielle de cet espace.", "The political formation of the Kingdom of Kongo, generally situated around the fourteenth century CE, does not mark the beginning of the human and material history of this space.", "La formación política del Reino del Kongo, generalmente situada en torno al siglo XIV de nuestra era, no marca el comienzo de la historia humana y material de este espacio.", "A formação política do Reino do Kongo, geralmente situada em torno do século XIV da nossa era, não marca o início da história humana e material deste espaço.")}</p><h2>{c("KONGO–KEMET : UN CHANTIER DE RECONSTRUCTION CIVILISATIONNELLE", "KONGO–KEMET: A PROJECT OF CIVILIZATIONAL RECONSTRUCTION", "KONGO–KEMET: UNA OBRA DE RECONSTRUCCIÓN CIVILIZATORIA", "KONGO–KEMET: UM ESTALEIRO DE RECONSTRUÇÃO CIVILIZACIONAL")}</h2>
    <p>{c("Depuis l’espace historique Kongo, fort d’une profondeur humaine, culturelle et civilisationnelle plurimillénaire, un programme de recherche entreprend de reconstruire les articulations civilisationnelles reliant les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie aux matrices historiques et culturelles de l’espace Kongo.", "From the historic Kongo space, with the strength of a multi-millennial human, cultural and civilizational depth, a research programme undertakes to reconstruct the civilizational articulations linking the Kemetic centres of Thebes, Memphis and Alexandria to the historical and cultural matrices of the Kongo space.", "Desde el espacio histórico Kongo, con la fuerza de una profundidad humana, cultural y civilizatoria plurimilenaria, un programa de investigación emprende la reconstrucción de las articulaciones civilizatorias que vinculan los focos kemíticos de Tebas, Menfis y Alejandría con las matrices históricas y culturales del espacio Kongo.", "A partir do espaço histórico Kongo, com a força de uma profundidade humana, cultural e civilizacional plurimilenar, um programa de investigação empreende reconstruir as articulações civilizacionais que ligam os focos kemíticos de Tebas, de Mênfis e de Alexandria às matrizes históricas e culturais do espaço Kongo.")}</p>
    <p>{c("Ce chantier porte sur les structures, les invariants, les traces, les chronologies et les trajectoires qui permettent de restituer les continuités et les articulations d’un ensemble civilisationnel dont l’intelligibilité a été fragmentée.", "This project concerns the structures, invariants, traces, chronologies and trajectories that make it possible to restore the continuities and articulations of a civilizational whole whose intelligibility has been fragmented.", "Esta obra versa sobre las estructuras, los invariantes, las huellas, las cronologías y las trayectorias que permiten restituir las continuidades y las articulaciones de un conjunto civilizatorio cuya inteligibilidad ha sido fragmentada.", "Este estaleiro incide sobre as estruturas, os invariantes, os vestígios, as cronologias e as trajetórias que permitem restituir as continuidades e as articulações de um conjunto civilizacional cuja inteligibilidade foi fragmentada.")}</p>
    <p>{c("La constitution des corpus et la confrontation des données donnent à cette reconstruction son assise documentaire et sa portée scientifique.", "The constitution of corpora and the confrontation of data give this reconstruction its documentary basis and its scientific scope.", "La constitución de los corpus y la confrontación de los datos dan a esta reconstrucción su base documental y su alcance científico.", "A constituição dos corpora e a confrontação dos dados conferem a esta reconstrução o seu assento documental e o seu alcance científico.")}</p>
    <p>{c("Depuis les profondeurs civilisationnelles de l’espace Kongo — Construire. Éprouver. Transmettre.", "From the civilizational depths of the Kongo space — Build. Test. Transmit.", "Desde las profundidades civilizatorias del espacio Kongo — Construir. Poner a prueba. Transmitir.", "A partir das profundidades civilizacionais do espaço Kongo — Construir. Pôr à prova. Transmitir.")}</p>
    <div className="campaign-actions"><Link className="btn" href="/kongo-kemet">{c("Explorer le programme Kongo–Kemet", "Explore the Kongo–Kemet programme", "Explorar el programa Kongo–Kemet", "Explorar o programa Kongo–Kemet")}</Link></div>
    <nav aria-label={aria} className="v73-deep-links"><Link href="/kongo-kemet">{c("Consulter le programme historique et comparatif", "Consult the historical and comparative programme", "Consultar el programa histórico y comparativo", "Consultar o programa histórico e comparativo")}</Link></nav></section><section className="campaign-sequence" id="sequence-10">
    <div className="sequence-kicker"><span className="sequence-number">11</span> {c("La transmission", "Transmission", "La transmisión", "A transmissão")}</div>
    <h2>{c("TRANSMETTRE LA CAPACITÉ DE RECONSTRUIRE", "TRANSMITTING THE CAPACITY TO RECONSTRUCT", "TRANSMITIR LA CAPACIDAD DE RECONSTRUIR", "TRANSMITIR A CAPACIDADE DE RECONSTRUIR")}</h2>
    <p>{c("La transmission ne consiste pas uniquement à transmettre des livres, des résultats ou des formules. Elle consiste à transmettre la capacité de remonter aux principes, de reconstruire les médiations, de mettre les hypothèses à l’épreuve et de produire une intelligibilité nouvelle.", "Transmission does not consist solely in handing on books, results or formulas. It consists in handing on the capacity to ascend to the principles, to reconstruct the mediations, to put hypotheses to the test and to produce a new intelligibility.", "La transmisión no consiste únicamente en transmitir libros, resultados o fórmulas. Consiste en transmitir la capacidad de remontarse a los principios, de reconstruir las mediaciones, de poner a prueba las hipótesis y de producir una inteligibilidad nueva.", "A transmissão não consiste apenas em transmitir livros, resultados ou fórmulas. Consiste em transmitir a capacidade de remontar aos princípios, de reconstruir as mediações, de pôr as hipóteses à prova e de produzir uma inteligibilidade nova.")}</p>
    <p>{c("Cette ambition s’inscrit dans une chaîne de déploiement institutionnel et intellectuel clairement ordonnée :", "This ambition belongs to a clearly ordered chain of institutional and intellectual deployment:", "Esta ambición se inscribe en una cadena de despliegue institucional e intelectual claramente ordenada:", "Esta ambição inscreve-se numa cadeia de desdobramento institucional e intelectual claramente ordenada:")}</p>
    <div aria-label={c("Chaîne institutionnelle", "Institutional chain", "Cadena institucional", "Cadeia institucional")} className="institutional-chain"><span>ORGANON</span><b>→</b><span>{c("L’ÉCOLE DE PENSÉE DE BRAZZAVILLE", "THE BRAZZAVILLE SCHOOL OF THOUGHT", "LA ESCUELA DE PENSAMIENTO DE BRAZZAVILLE", "A ESCOLA DE PENSAMENTO DE BRAZZAVILLE")}</span><b>→</b><span>{c("CITÉ DU SAVOIR — NOUVELLE THÈBES", "CITY OF KNOWLEDGE — NEW THEBES", "CIUDAD DEL SABER — NUEVA TEBAS", "CIDADE DO SABER — NOVA TEBAS")}</span></div>
    <p>{c("L’École de pensée de Brazzaville constitue le lieu de structuration et de transmission de cette démarche. La Cité du Savoir et la Nouvelle Thèbes en prolongent l’horizon de construction.", "The Brazzaville School of Thought is the place where this endeavour is structured and transmitted. The City of Knowledge and the New Thebes extend its horizon of construction.", "La Escuela de pensamiento de Brazzaville constituye el lugar de estructuración y de transmisión de este proceder. La Ciudad del Saber y la Nueva Tebas prolongan su horizonte de construcción.", "A Escola de pensamento de Brazzaville constitui o lugar de estruturação e de transmissão desta abordagem. A Cidade do Saber e a Nova Tebas prolongam o seu horizonte de construção.")}</p>
    <p>{c("Les Principes Retrouvés ouvrent un chantier auquel sont appelés lecteurs, chercheurs, juristes, historiens, praticiens et interlocuteurs.", "Les Principes Retrouvés open a project to which readers, researchers, jurists, historians, practitioners and interlocutors are called.", "Les Principes Retrouvés abren una obra a la que están llamados lectores, investigadores, juristas, historiadores, profesionales e interlocutores.", "Les Principes Retrouvés abrem um estaleiro para o qual são chamados leitores, investigadores, juristas, historiadores, profissionais e interlocutores.")}</p>
    <p className="sequence-subtitle">{c("CONSTRUIRE. ÉPROUVER. TRANSMETTRE.", "BUILD. TEST. TRANSMIT.", "CONSTRUIR. PONER A PRUEBA. TRANSMITIR.", "CONSTRUIR. PÔR À PROVA. TRANSMITIR.")}</p>
    <nav aria-label={aria} className="v73-deep-links"><Link href="/transmission">{c("Découvrir le programme de transmission", "Discover the transmission programme", "Descubrir el programa de transmisión", "Descobrir o programa de transmissão")}</Link></nav></section></div>
  );
}

/**
 * Publication autonome — Fascicule 01 : encart placé sous la campagne du
 * Fronton. Le PDF est celui de l’édition publique (en français), servi tel quel.
 */
export function FasciculeFronton({ langue }: { langue: Langue }) {
  const c = choisir(langue);
  return (
    <section
      aria-label={c(
        "Publication autonome — Fascicule 01",
        "Stand-alone publication — Fascicle 01",
        "Publicación autónoma — Fascículo 01",
        "Publicação autónoma — Fascículo 01",
      )}
      className="fronton-fascicule-feature content"
      id="fascicule-01-fronton"
    >
      <div className="wrap">
        <div className="fascicule-feature-card">
          <div className="fascicule-feature-copy">
            <div className="kicker">
              {c(
                "PUBLICATION À DÉCOUVRIR · FASCICULE 01",
                "PUBLICATION TO DISCOVER · FASCICLE 01",
                "PUBLICACIÓN POR DESCUBRIR · FASCÍCULO 01",
                "PUBLICAÇÃO A DESCOBRIR · FASCÍCULO 01",
              )}
            </div>
            <h2>{c("Kongo – Thèbes – Memphis – Alexandrie", "Kongo – Thebes – Memphis – Alexandria", "Kongo – Tebas – Menfis – Alejandría", "Kongo – Tebas – Mênfis – Alexandria")}</h2>
            <p className="fascicule-subtitle">
              {c(
                "Synthèse des cinq fiches comparatives",
                "Synthesis of the five comparative sheets",
                "Síntesis de las cinco fichas comparativas",
                "Síntese das cinco fichas comparativas",
              )}
            </p>
            <p>
              {c(
                "Première synthèse documentaire du programme de reconstruction civilisationnelle Kongo–Kemet. Cette édition rassemble les acquis des cinq fiches comparatives, expose les invariants fonctionnels étudiés et distingue les faits établis, les reconstructions, les convergences et les relations historiques particulières à approfondir.",
                "First documentary synthesis of the Kongo–Kemet programme of civilizational reconstruction. This edition gathers the findings of the five comparative sheets, sets out the functional invariants studied and distinguishes established facts, reconstructions, convergences and particular historical relations still to be explored.",
                "Primera síntesis documental del programa de reconstrucción civilizatoria Kongo–Kemet. Esta edición reúne lo adquirido en las cinco fichas comparativas, expone los invariantes funcionales estudiados y distingue los hechos establecidos, las reconstrucciones, las convergencias y las relaciones históricas particulares que deben profundizarse.",
                "Primeira síntese documental do programa de reconstrução civilizacional Kongo–Kemet. Esta edição reúne os resultados das cinco fichas comparativas, expõe os invariantes funcionais estudados e distingue os factos estabelecidos, as reconstruções, as convergências e as relações históricas particulares a aprofundar.",
              )}
            </p>
            <p className="fascicule-meta">
              {c(
                "Fascicule de recherche · Édition consolidée · Brazzaville — décembre 2026",
                "Research fascicle · Consolidated edition · Brazzaville — December 2026",
                "Fascículo de investigación · Edición consolidada · Brazzaville — diciembre de 2026",
                "Fascículo de investigação · Edição consolidada · Brazzaville — dezembro de 2026",
              )}
            </p>
            <a className="btn fascicule-download" href={FASCICULE_01_PDF} rel="noopener" target="_blank">
              {c(
                "Consulter le Fascicule 01 (PDF — 16 pages)",
                "Read Fascicle 01 (PDF — 16 pages, in French)",
                "Consultar el Fascículo 01 (PDF — 16 páginas, en francés)",
                "Consultar o Fascículo 01 (PDF — 16 páginas, em francês)",
              )}
            </a>{" "}
            <a className="v90-resource-link" href={NOTE_POSITIONNEMENT_PDF} rel="noopener" target="_blank">
              {c(
                "Lire la note de positionnement éditorial (PDF)",
                "Read the editorial positioning note (PDF, in French)",
                "Leer la nota de posicionamiento editorial (PDF, en francés)",
                "Ler a nota de posicionamento editorial (PDF, em francês)",
              )}
            </a>
          </div>
          <div
            aria-label={c(
              "Fascicule de recherche numéro 01",
              "Research fascicle number 01",
              "Fascículo de investigación número 01",
              "Fascículo de investigação número 01",
            )}
            className="fascicule-feature-mark"
          >
            <span>LES PRINCIPES RETROUVÉS</span>
            <strong>
              {c("FASCICULE", "FASCICLE", "FASCÍCULO", "FASCÍCULO")}
              <br />
              01
            </strong>
            <small>KONGO — KEMET</small>
          </div>
        </div>
      </div>
      <nav
        aria-label={c(
          "Développements intérieurs correspondants",
          "Related in-depth developments",
          "Desarrollos interiores correspondientes",
          "Desenvolvimentos interiores correspondentes",
        )}
        className="v73-deep-links"
      >
        <Link href="/transmission#fascicule-01-transmission">
          {c(
            "Retrouver le fascicule dans Transmission",
            "Find the fascicle in Transmission",
            "Encontrar el fascículo en Transmisión",
            "Encontrar o fascículo em Transmissão",
          )}
        </Link>
      </nav>
    </section>
  );
}

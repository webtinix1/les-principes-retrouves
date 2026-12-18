import { choisir } from "@/lib/choix-langue";
import type { Langue } from "@/payload/localisation";

/**
 * Section « Tome II · Argumentaire et publics de lecture » de la page Les
 * ouvrages (maquette V13, `section.tome-ii-audience-guide`). Texte français
 * mot pour mot ; EN / ES / PT-PT choisis selon la langue de la route.
 */
export function OuvrageArgumentaire({ langue }: { langue: Langue }) {
  const c = choisir(langue);

  const publics: { titre: string; these: string; texte: string }[] = [
    {
      titre: c(
        "Avocats et praticiens du contentieux public",
        "Lawyers and public-law litigators",
        "Abogados y profesionales del contencioso público",
        "Advogados e profissionais do contencioso público",
      ),
      these: c(
        "Quand la procédure ferme le litige sans trancher le droit, l’argumentation doit retrouver sa portée.",
        "When procedure closes the dispute without ruling on the law, the argument must recover its reach.",
        "Cuando el procedimiento cierra el litigio sin resolver el derecho, la argumentación debe recuperar su alcance.",
        "Quando o processo encerra o litígio sem decidir o direito, a argumentação deve recuperar o seu alcance.",
      ),
      texte: c(
        "Repérer la Fiction de clôture, reconstruire les prémisses du raisonnement et mieux formuler une question de droit distincte et déterminante.",
        "Spot the Fiction of Closure, reconstruct the premises of the reasoning and better formulate a distinct and decisive question of law.",
        "Detectar la Ficción de clausura, reconstruir las premisas del razonamiento y formular mejor una cuestión de derecho distinta y determinante.",
        "Identificar a Ficção de encerramento, reconstruir as premissas do raciocínio e formular melhor uma questão de direito distinta e determinante.",
      ),
    },
    {
      titre: c(
        "Magistrats des juridictions suprêmes et constitutionnelles",
        "Judges of supreme and constitutional courts",
        "Magistrados de las jurisdicciones supremas y constitucionales",
        "Magistrados dos tribunais supremos e constitucionais",
      ),
      these: c(
        "La question est celle des conditions juridiques d’une rectification, non celle d’un pouvoir sans limites.",
        "The question concerns the legal conditions of a rectification, not an unlimited power.",
        "La cuestión es la de las condiciones jurídicas de una rectificación, no la de un poder sin límites.",
        "A questão é a das condições jurídicas de uma retificação, não a de um poder sem limites.",
      ),
      texte: c(
        "Interroger les impasses du raisonnement et les garanties qui encadrent toute démarche corrective : compétence, contradictoire, motivation, proportionnalité et non-substitution.",
        "Examine the dead ends of the reasoning and the safeguards that frame any corrective step: jurisdiction, adversarial procedure, reasoning, proportionality and non-substitution.",
        "Interrogar los callejones sin salida del razonamiento y las garantías que enmarcan toda actuación correctora: competencia, contradicción, motivación, proporcionalidad y no sustitución.",
        "Interrogar os impasses do raciocínio e as garantias que enquadram qualquer diligência corretiva: competência, contraditório, fundamentação, proporcionalidade e não substituição.",
      ),
    },
    {
      titre: c(
        "Juristes d’entreprise et juristes-conseils",
        "In-house counsel and legal advisers",
        "Juristas de empresa y asesores jurídicos",
        "Juristas de empresa e consultores jurídicos",
      ),
      these: c(
        "Ne découvrez pas la faille juridique au moment où le contentieux éclate.",
        "Do not discover the legal flaw when the dispute breaks out.",
        "No descubra la falla jurídica en el momento en que estalla el contencioso.",
        "Não descubra a falha jurídica no momento em que o contencioso rebenta.",
      ),
      texte: c(
        "Détecter les incohérences, qualifier les risques et distinguer l’obstacle procédural de la question substantielle avant la cristallisation du litige.",
        "Detect inconsistencies, characterise risks and distinguish the procedural obstacle from the substantive question before the dispute crystallises.",
        "Detectar las incoherencias, calificar los riesgos y distinguir el obstáculo procesal de la cuestión sustantiva antes de la cristalización del litigio.",
        "Detetar as incoerências, qualificar os riscos e distinguir o obstáculo processual da questão substantiva antes da cristalização do litígio.",
      ),
    },
    {
      titre: c(
        "Professeurs et enseignants-chercheurs",
        "Professors and academic researchers",
        "Profesores e investigadores docentes",
        "Professores e docentes-investigadores",
      ),
      these: c(
        "Le raisonnement constitutionnel peut-il être reconstruit depuis Brazzaville et confronté à l’universel ?",
        "Can constitutional reasoning be rebuilt from Brazzaville and confronted with the universal?",
        "¿Puede reconstruirse el razonamiento constitucional desde Brazzaville y confrontarse con lo universal?",
        "Pode o raciocínio constitucional ser reconstruído a partir de Brazzaville e confrontado com o universal?",
      ),
      texte: c(
        "Disposer d’un objet de discussion articulant concepts critiques, reconstruction du syllogisme, matrice kémitique de Maât et neuf expériences juridictionnelles comparées.",
        "Have an object of discussion combining critical concepts, a reconstruction of the syllogism, the Kemetic matrix of Maât and nine compared judicial experiences.",
        "Disponer de un objeto de discusión que articule conceptos críticos, reconstrucción del silogismo, matriz kemítica de Maât y nueve experiencias jurisdiccionales comparadas.",
        "Dispor de um objeto de discussão que articule conceitos críticos, reconstrução do silogismo, matriz kemítica de Maât e nove experiências jurisdicionais comparadas.",
      ),
    },
    {
      titre: c("Doctorants en droit", "Doctoral students in law", "Doctorandos en derecho", "Doutorandos em direito"),
      these: c(
        "Ne vous bornez plus à commenter la jurisprudence : interrogez les fondements du raisonnement juridictionnel.",
        "Do not merely comment on case law: question the foundations of judicial reasoning.",
        "No se limite a comentar la jurisprudencia: interrogue los fundamentos del razonamiento jurisdiccional.",
        "Não se limite a comentar a jurisprudência: interrogue os fundamentos do raciocínio jurisdicional.",
      ),
      texte: c(
        "Mobiliser des concepts définis, une méthode de démonstration, un corpus comparatif et une chaîne d’analyse explicite pour construire une recherche problématisée.",
        "Draw on defined concepts, a method of demonstration, a comparative corpus and an explicit chain of analysis to build a problem-driven piece of research.",
        "Movilizar conceptos definidos, un método de demostración, un corpus comparativo y una cadena de análisis explícita para construir una investigación problematizada.",
        "Mobilizar conceitos definidos, um método de demonstração, um corpus comparativo e uma cadeia de análise explícita para construir uma investigação problematizada.",
      ),
    },
    {
      titre: c(
        "Chercheurs et spécialistes de théorie du droit",
        "Researchers and legal theorists",
        "Investigadores y especialistas en teoría del derecho",
        "Investigadores e especialistas em teoria do direito",
      ),
      these: c(
        "Du principe d’intelligibilité — Maât–Σ — à l’épreuve du prétoire.",
        "From the principle of intelligibility — Maât–Σ — to the test of the courtroom.",
        "Del principio de inteligibilidad — Maât–Σ — a la prueba del estrado.",
        "Do princípio de inteligibilidade — Maât–Σ — à prova do tribunal.",
      ),
      texte: c(
        "Examiner la transposition opératoire de Maât et de la Méthode M, confrontée au droit positif, au raisonnement juridictionnel, au comparatisme et à l’histoire.",
        "Examine the operational transposition of Maât and of Method M, confronted with positive law, judicial reasoning, comparative law and history.",
        "Examinar la transposición operativa de Maât y del Método M, confrontada con el derecho positivo, el razonamiento jurisdiccional, el comparatismo y la historia.",
        "Examinar a transposição operatória de Maât e do Método M, confrontada com o direito positivo, o raciocínio jurisdicional, o comparatismo e a história.",
      ),
    },
  ];

  const avancees: { terme: string; texte: string }[] = [
    {
      terme: c(
        "Cascade entropique de la rupture :",
        "Entropic cascade of rupture:",
        "Cascada entrópica de la ruptura:",
        "Cascata entrópica da rutura:",
      ),
      texte: c(
        "lecture ordonnée du passage de l’injustice à l’incorrection, au dysfonctionnement, au désordre et à Isfet.",
        "an ordered reading of the passage from injustice to incorrectness, dysfunction, disorder and Isfet.",
        "lectura ordenada del paso de la injusticia a la incorrección, la disfunción, el desorden e Isfet.",
        "leitura ordenada da passagem da injustiça à incorreção, à disfunção, à desordem e a Isfet.",
      ),
    },
    {
      terme: c("Fiction de clôture :", "Fiction of Closure:", "Ficción de clausura:", "Ficção de encerramento:"),
      texte: c(
        "analyse de l’extension d’une clôture procédurale à une question distincte et déterminante non examinée au fond, avec la réflexion sur la chose jugée structurelle.",
        "an analysis of the extension of a procedural closure to a distinct and decisive question not examined on the merits, with a reflection on structural res judicata.",
        "análisis de la extensión de un cierre procesal a una cuestión distinta y determinante no examinada en cuanto al fondo, con la reflexión sobre la cosa juzgada estructural.",
        "análise da extensão de um encerramento processual a uma questão distinta e determinante não examinada quanto ao mérito, com a reflexão sobre o caso julgado estrutural.",
      ),
    },
    {
      terme: c(
        "Syllogisme Dégradé et Syllogisme Réel :",
        "Degraded Syllogism and Real Syllogism:",
        "Silogismo Degradado y Silogismo Real:",
        "Silogismo Degradado e Silogismo Real:",
      ),
      texte: c(
        "diagnostic du formalisme de substitution et reconstruction du raisonnement à partir de la véritable question de droit.",
        "a diagnosis of substitution formalism and a reconstruction of the reasoning starting from the real question of law.",
        "diagnóstico del formalismo de sustitución y reconstrucción del razonamiento a partir de la verdadera cuestión de derecho.",
        "diagnóstico do formalismo de substituição e reconstrução do raciocínio a partir da verdadeira questão de direito.",
      ),
    },
    {
      terme: c(
        "Proactivité judiciaire encadrée et Imperium de la rectification :",
        "Framed judicial proactivity and the Imperium of rectification:",
        "Proactividad judicial enmarcada e Imperium de la rectificación:",
        "Proatividade judicial enquadrada e Imperium da retificação:",
      ),
      texte: c(
        "formalisation d’une fonction corrective et distinction des niveaux interprétatif, procédural interne et ouverture d’instance.",
        "formalisation of a corrective function and distinction between the interpretive level, the internal procedural level and the opening of proceedings.",
        "formalización de una función correctora y distinción de los niveles interpretativo, procesal interno y apertura de instancia.",
        "formalização de uma função corretiva e distinção dos níveis interpretativo, processual interno e abertura de instância.",
      ),
    },
    {
      terme: c(
        "Transposition opératoire de la matrice kémitique de Maât :",
        "Operational transposition of the Kemetic matrix of Maât:",
        "Transposición operativa de la matriz kemítica de Maât:",
        "Transposição operatória da matriz kemítica de Maât:",
      ),
      texte: c(
        "articulation Maât → Ir Maât → Oupet → Serekh dans la réflexion contemporaine sur l’intelligibilité et la restauration de l’ordre juridique.",
        "the articulation Maât → Ir Maât → Oupet → Serekh in contemporary thinking on intelligibility and the restoration of the legal order.",
        "articulación Maât → Ir Maât → Oupet → Serekh en la reflexión contemporánea sobre la inteligibilidad y la restauración del orden jurídico.",
        "articulação Maât → Ir Maât → Oupet → Serekh na reflexão contemporânea sobre a inteligibilidade e o restabelecimento da ordem jurídica.",
      ),
    },
    {
      terme: c(
        "Confrontation comparative :",
        "Comparative confrontation:",
        "Confrontación comparativa:",
        "Confrontação comparativa:",
      ),
      texte: c(
        "étude de neuf expériences ou espaces juridictionnels — Inde, Afrique du Sud, Kenya, Bénin, Colombie, Mexique, Canada, Allemagne et États-Unis — avec la contre-épreuve historique de Rivonia (1963–1964).",
        "a study of nine judicial experiences or jurisdictions — India, South Africa, Kenya, Benin, Colombia, Mexico, Canada, Germany and the United States — with the historical counter-test of Rivonia (1963–1964).",
        "estudio de nueve experiencias o espacios jurisdiccionales — India, Sudáfrica, Kenia, Benín, Colombia, México, Canadá, Alemania y Estados Unidos — con la contraprueba histórica de Rivonia (1963–1964).",
        "estudo de nove experiências ou espaços jurisdicionais — Índia, África do Sul, Quénia, Benim, Colômbia, México, Canadá, Alemanha e Estados Unidos — com a contraprova histórica de Rivonia (1963–1964).",
      ),
    },
    {
      terme: c(
        "Arsenal opérationnel :",
        "Operational arsenal:",
        "Arsenal operativo:",
        "Arsenal operacional:",
      ),
      texte: c(
        "chaîne canonique, guide technique d’invocation, fiche pratique de contrôle avant dépôt et modèle fictif d’arrêt à initiative d’office conditionnelle.",
        "canonical chain, technical guide to invocation, practical pre-filing checklist and a fictitious model judgment on conditional own-motion initiative.",
        "cadena canónica, guía técnica de invocación, ficha práctica de control antes de la presentación y modelo ficticio de sentencia con iniciativa de oficio condicional.",
        "cadeia canónica, guia técnico de invocação, ficha prática de controlo antes da apresentação e modelo fictício de acórdão de iniciativa oficiosa condicional.",
      ),
    },
  ];

  const instruments: { titre: string; texte: string }[] = [
    {
      titre: c("1. Chaîne canonique", "1. Canonical chain", "1. Cadena canónica", "1. Cadeia canónica"),
      texte: c(
        "Anomalie → Nécessité → Compétence → Initiative → Contradictoire → Motivation → Proportionnalité → Restauration → Non-substitution.",
        "Anomaly → Necessity → Jurisdiction → Initiative → Adversarial procedure → Reasoning → Proportionality → Restoration → Non-substitution.",
        "Anomalía → Necesidad → Competencia → Iniciativa → Contradicción → Motivación → Proporcionalidad → Restauración → No sustitución.",
        "Anomalia → Necessidade → Competência → Iniciativa → Contraditório → Fundamentação → Proporcionalidade → Restauração → Não substituição.",
      ),
    },
    {
      titre: c(
        "2. Guide technique d’invocation",
        "2. Technical guide to invocation",
        "2. Guía técnica de invocación",
        "2. Guia técnico de invocação",
      ),
      texte: c(
        "Une méthode d’analyse des clôtures procédurales et des atteintes constitutionnelles graves, attentive aux fondements explicites comme aux principes implicites.",
        "A method for analysing procedural closures and serious constitutional infringements, attentive to explicit grounds as well as implicit principles.",
        "Un método de análisis de los cierres procesales y de las vulneraciones constitucionales graves, atento tanto a los fundamentos explícitos como a los principios implícitos.",
        "Um método de análise dos encerramentos processuais e das violações constitucionais graves, atento tanto aos fundamentos explícitos como aos princípios implícitos.",
      ),
    },
    {
      titre: c(
        "3. Fiche de contrôle avant dépôt",
        "3. Pre-filing checklist",
        "3. Ficha de control antes de la presentación",
        "3. Ficha de controlo antes da apresentação",
      ),
      texte: c(
        "Un instrument de vérification rapide de la construction juridique et de ses conditions d’invocation.",
        "A tool for quickly checking the legal construction and the conditions for invoking it.",
        "Un instrumento de verificación rápida de la construcción jurídica y de sus condiciones de invocación.",
        "Um instrumento de verificação rápida da construção jurídica e das suas condições de invocação.",
      ),
    },
    {
      titre: c(
        "4. Modèle fictif d’arrêt",
        "4. Fictitious model judgment",
        "4. Modelo ficticio de sentencia",
        "4. Modelo fictício de acórdão",
      ),
      texte: c(
        "Une illustration d’initiative d’office conditionnelle et des garanties qui doivent l’encadrer.",
        "An illustration of conditional own-motion initiative and of the safeguards that must frame it.",
        "Una ilustración de iniciativa de oficio condicional y de las garantías que deben enmarcarla.",
        "Uma ilustração de iniciativa oficiosa condicional e das garantias que a devem enquadrar.",
      ),
    },
  ];

  return (
    <section className="tome-ii-audience-guide major-section" aria-labelledby="tome-ii-audience-title">
      <div className="eyebrow">
        {c(
          "Tome II · Argumentaire et publics de lecture",
          "Volume II · Rationale and reading audiences",
          "Tomo II · Argumentario y públicos de lectura",
          "Tomo II · Argumentário e públicos de leitura",
        )}
      </div>
      <h2 id="tome-ii-audience-title">
        {c(
          "Ce que le Tome II apporte aux professionnels et aux chercheurs",
          "What Volume II offers to practitioners and researchers",
          "Lo que el Tomo II aporta a los profesionales y a los investigadores",
          "O que o Tomo II traz aos profissionais e aos investigadores",
        )}
      </h2>
      <p className="lead">
        {c(
          "Le Tome II ne propose pas seulement un commentaire de décisions. Il met à disposition une construction doctrinale qui articule l’expérience contentieuse congolaise, l’analyse du raisonnement juridictionnel, la confrontation comparative et des instruments de travail.",
          "Volume II does not merely offer a commentary on decisions. It provides a doctrinal construction that links the Congolese litigation experience, the analysis of judicial reasoning, comparative confrontation and working tools.",
          "El Tomo II no propone solamente un comentario de decisiones. Pone a disposición una construcción doctrinal que articula la experiencia contenciosa congoleña, el análisis del razonamiento jurisdiccional, la confrontación comparativa y herramientas de trabajo.",
          "O Tomo II não propõe apenas um comentário de decisões. Disponibiliza uma construção doutrinal que articula a experiência contenciosa congolesa, a análise do raciocínio jurisdicional, a confrontação comparativa e instrumentos de trabalho.",
        )}
      </p>
      <div className="tome-ii-synthesis">
        <p>
          <strong>{c("Le problème directeur.", "The guiding problem.", "El problema rector.", "O problema diretor.")}</strong>{" "}
          {c(
            "Que se passe-t-il lorsqu’un motif de procédure — recevabilité, délai ou autorité de la chose jugée — tient lieu de réponse à une question juridique distincte et déterminante qui n’a pas été examinée au fond ?",
            "What happens when a procedural ground — admissibility, time limit or the authority of res judicata — stands in for the answer to a distinct and decisive legal question that has not been examined on the merits?",
            "¿Qué ocurre cuando un motivo procesal — admisibilidad, plazo o autoridad de la cosa juzgada — hace las veces de respuesta a una cuestión jurídica distinta y determinante que no ha sido examinada en cuanto al fondo?",
            "O que sucede quando um motivo processual — admissibilidade, prazo ou autoridade do caso julgado — faz as vezes de resposta a uma questão jurídica distinta e determinante que não foi examinada quanto ao mérito?",
          )}
        </p>
        <p>
          <strong>{c("La proposition.", "The proposal.", "La propuesta.", "A proposta.")}</strong>{" "}
          {c(
            "Débusquer la Fiction de clôture, distinguer le Syllogisme Dégradé du Syllogisme Réel et examiner les conditions d’une proactivité judiciaire encadrée, sans postuler un pouvoir juridictionnel illimité.",
            "Flush out the Fiction of Closure, distinguish the Degraded Syllogism from the Real Syllogism and examine the conditions of a framed judicial proactivity, without postulating an unlimited judicial power.",
            "Desenmascarar la Ficción de clausura, distinguir el Silogismo Degradado del Silogismo Real y examinar las condiciones de una proactividad judicial enmarcada, sin postular un poder jurisdiccional ilimitado.",
            "Desmascarar a Ficção de encerramento, distinguir o Silogismo Degradado do Silogismo Real e examinar as condições de uma proatividade judicial enquadrada, sem postular um poder jurisdicional ilimitado.",
          )}
        </p>
      </div>
      <h3>
        {c(
          "Six portes d’entrée selon les publics",
          "Six entry points for six audiences",
          "Seis puertas de entrada según los públicos",
          "Seis portas de entrada consoante os públicos",
        )}
      </h3>
      <div className="grid audience-grid">
        {publics.map((p) => (
          <article key={p.titre} className="card audience-card">
            <h4>{p.titre}</h4>
            <p className="audience-claim">{p.these}</p>
            <p>{p.texte}</p>
          </article>
        ))}
      </div>
      <h3>
        {c(
          "Les sept avancées doctrinales du volume",
          "The seven doctrinal advances of the volume",
          "Los siete avances doctrinales del volumen",
          "Os sete avanços doutrinais do volume",
        )}
      </h3>
      <ol className="tome-ii-advances">
        {avancees.map((a) => (
          <li key={a.terme}>
            <strong>{a.terme}</strong> {a.texte}
          </li>
        ))}
      </ol>
      <h3>
        {c(
          "Un arsenal de travail en quatre instruments",
          "A working arsenal of four instruments",
          "Un arsenal de trabajo en cuatro instrumentos",
          "Um arsenal de trabalho em quatro instrumentos",
        )}
      </h3>
      <div className="grid tools-grid">
        {instruments.map((i) => (
          <article key={i.titre} className="card">
            <h4>{i.titre}</h4>
            <p>{i.texte}</p>
          </article>
        ))}
      </div>
      <p className="editorial-caution">
        <strong>{c("Précaution de lecture.", "Reading caution.", "Precaución de lectura.", "Precaução de leitura.")}</strong>{" "}
        {c(
          "La construction proposée est une thèse doctrinale à éprouver au regard du droit positif. Elle ne présume pas l’existence, en droit congolais, d’une compétence générale d’autosaisine et ne transforme pas les mécanismes étrangers en compétences directement transposables.",
          "The proposed construction is a doctrinal thesis to be tested against positive law. It does not presume the existence, in Congolese law, of a general power of self-referral and does not turn foreign mechanisms into directly transposable powers.",
          "La construcción propuesta es una tesis doctrinal que debe contrastarse con el derecho positivo. No presume la existencia, en el derecho congoleño, de una competencia general de autorremisión y no convierte los mecanismos extranjeros en competencias directamente transponibles.",
          "A construção proposta é uma tese doutrinal a testar à luz do direito positivo. Não presume a existência, no direito congolês, de uma competência geral de autorremissão e não transforma os mecanismos estrangeiros em competências diretamente transponíveis.",
        )}
      </p>
      <p className="closing-line">
        {c(
          "Le Tome I fonde ; le Tome II éprouve et applique juridiquement cette construction.",
          "Volume I lays the foundation; Volume II tests and applies this construction in legal terms.",
          "El Tomo I funda; el Tomo II pone a prueba y aplica jurídicamente esta construcción.",
          "O Tomo I fundamenta; o Tomo II testa e aplica juridicamente esta construção.",
        )}
      </p>
    </section>
  );
}

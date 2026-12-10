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
    title: c("Maât — Σ", "Maat — Σ", "Maat — Σ", "Maat — Σ"),
    description: c(
      "Du principe d’intelligibilité à sa formalisation contemporaine.",
      "From the principle of intelligibility to its contemporary formalization.",
      "Del principio de inteligibilidad a su formalización contemporánea.",
      "Do princípio de inteligibilidade à sua formalização contemporânea.",
    ),
    path: "/seuil",
    langue,
  });
}

/** Maât — Σ : du principe d’intelligibilité à sa formalisation contemporaine. */
export default async function SeuilPage({ params }: Props) {
  const langue = await langueDe(params);
  const c = choisir(langue);
  return (
    <section className="page fade" id="page-seuil">
      <div className="seuil-page">
        <div className="seuil-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="v46-seuil-emblem"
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
              "LE SEUIL — FONDEMENT PRINCIPIEL",
              "THE THRESHOLD — PRINCIPIAL FOUNDATION",
              "EL UMBRAL — FUNDAMENTO PRINCIPIAL",
              "O LIMIAR — FUNDAMENTO PRINCIPIAL",
            )}
          </div>
          <h1>{c("Maât — Σ", "Maat — Σ", "Maat — Σ", "Maat — Σ")}</h1>
          <p className="subtitle">
            {c(
              "Du principe d’intelligibilité à sa formalisation contemporaine",
              "From the principle of intelligibility to its contemporary formalization",
              "Del principio de inteligibilidad a su formalización contemporánea",
              "Do princípio de inteligibilidade à sua formalização contemporânea",
            )}
          </p>
        </div>
        <div className="wrap seuil-body">
          <div className="seuil-equation">
            <p>
              <strong>{c("Maât", "Maat", "Maat", "Maat")}</strong>{" "}
              {c(
                ": principe d’intelligibilité au niveau principiel ; elle engage l’ordre juste, la vérité, la rectitude, l’équilibre et la cohérence des relations.",
                ": principle of intelligibility at the principial level; it engages just order, truth, rectitude, balance and the coherence of relations.",
                ": principio de inteligibilidad en el nivel principial; compromete el orden justo, la verdad, la rectitud, el equilibrio y la coherencia de las relaciones.",
                ": princípio de inteligibilidade ao nível principial; envolve a ordem justa, a verdade, a retidão, o equilíbrio e a coerência das relações.",
              )}
            </p>
            <p>
              <strong>Σ</strong>{" "}
              {c(
                ": formalisation structurelle contemporaine de cette architecture comme Substratum Commun. Elle ne remplace pas Maât : elle en rend l’organisation conceptuellement examinable.",
                ": contemporary structural formalization of this architecture as Common Substratum. It does not replace Maat: it makes its organization conceptually examinable.",
                ": formalización estructural contemporánea de esta arquitectura como Sustrato Común. No sustituye a Maat: hace examinable conceptualmente su organización.",
                ": formalização estrutural contemporânea desta arquitetura como Substrato Comum. Não substitui Maat: torna a sua organização conceptualmente examinável.",
              )}
            </p>
          </div>
          <section className="seuil-doctrine">
            <h2>
              {c(
                "Maât : un principe qui engage l’ordre tout entier",
                "Maat: a principle that engages the whole of order",
                "Maat: un principio que compromete el orden entero",
                "Maat: um princípio que envolve a ordem inteira",
              )}
            </h2>
            <p>
              {c(
                "Maât ne se réduit ni à une vertu individuelle, ni à une représentation décorative de l’Égypte ancienne, ni à un simple synonyme de la justice contemporaine. Dans les matériaux kémitiques, le terme articule plusieurs dimensions : vérité, justice, rectitude, équilibre et ordre. Ces dimensions se répondent : dire vrai, agir avec rectitude, exercer une responsabilité sans partialité et rétablir une relation compromise participent d’une même exigence de cohérence.",
                "Maat is reducible neither to an individual virtue, nor to a decorative representation of ancient Egypt, nor to a mere synonym for contemporary justice. In the Kemetic materials, the term articulates several dimensions: truth, justice, rectitude, balance and order. These dimensions answer to one another: speaking truthfully, acting with rectitude, exercising a responsibility without partiality and restoring a compromised relation all belong to one and the same requirement of coherence.",
                "Maat no se reduce ni a una virtud individual, ni a una representación decorativa del Egipto antiguo, ni a un simple sinónimo de la justicia contemporánea. En los materiales kemíticos, el término articula varias dimensiones: verdad, justicia, rectitud, equilibrio y orden. Estas dimensiones se responden entre sí: decir la verdad, actuar con rectitud, ejercer una responsabilidad sin parcialidad y restablecer una relación comprometida participan de una misma exigencia de coherencia.",
                "Maat não se reduz nem a uma virtude individual, nem a uma representação decorativa do Egito antigo, nem a um simples sinónimo da justiça contemporânea. Nos materiais kemíticos, o termo articula várias dimensões: verdade, justiça, retidão, equilíbrio e ordem. Estas dimensões correspondem-se: dizer a verdade, agir com retidão, exercer uma responsabilidade sem parcialidade e restabelecer uma relação comprometida participam de uma mesma exigência de coerência.",
              )}
            </p>
            <p>
              {c(
                "La recherche des Principes Retrouvés mobilise cette matrice au niveau principiel : Maât permet d’interroger les conditions qui rendent un ordre intelligible, sa conservation et sa restauration. Σ en propose une formalisation contemporaine ; la distinction entre le principe et sa formalisation doit demeurer entière.",
                "The research of Les Principes Retrouvés mobilizes this matrix at the principial level: Maat makes it possible to examine the conditions that render an order intelligible, its preservation and its restoration. Σ proposes a contemporary formalization of it; the distinction between the principle and its formalization must remain intact.",
                "La investigación de Les Principes Retrouvés moviliza esta matriz en el nivel principial: Maat permite interrogar las condiciones que hacen inteligible un orden, su conservación y su restauración. Σ propone de ella una formalización contemporánea; la distinción entre el principio y su formalización debe mantenerse íntegra.",
                "A investigação de Les Principes Retrouvés mobiliza esta matriz ao nível principial: Maat permite interrogar as condições que tornam inteligível uma ordem, a sua conservação e a sua restauração. Σ propõe dela uma formalização contemporânea; a distinção entre o princípio e a sua formalização deve permanecer inteira.",
              )}
            </p>
          </section>
          <section className="seuil-doctrine">
            <h2>
              {c(
                "Deux témoins kémitiques : l’Oasien et Rekhmirê",
                "Two Kemetic witnesses: the Man of the Oasis and Rekhmire",
                "Dos testigos kemíticos: el Oasiano y Rekhmire",
                "Duas testemunhas kemíticas: o Homem do Oásis e Rekhmire",
              )}
            </h2>
            <div className="seuil-witness">
              <h3>
                {c(
                  "L’Oasien : la parole qui réclame le redressement",
                  "The Man of the Oasis: the word that demands redress",
                  "El Oasiano: la palabra que reclama la rectificación",
                  "O Homem do Oásis: a palavra que reclama a reparação",
                )}
              </h3>
              <p>
                {c(
                  "Dans le récit connu sous le titre du ",
                  "In the narrative known under the title of ",
                  "En el relato conocido con el título de ",
                  "Na narrativa conhecida sob o título de ",
                )}
                <em>{c("Paysan éloquent", "The Eloquent Peasant", "El campesino elocuente", "O Camponês Eloquente")}</em>
                {c(
                  ", Khounânoup, homme venu de l’oasis, victime d’une spoliation, adresse au responsable Rensi des requêtes répétées. Sa parole ne demande pas seulement réparation d’un dommage particulier : elle rappelle à celui qui détient une charge que l’autorité doit faire prévaloir Maât, entendre la plainte et remettre les choses dans leur juste relation.",
                  ", Khounânoup, a man from the oasis and the victim of a dispossession, addresses repeated petitions to the official Rensi. His word does not merely seek redress for a particular harm: it reminds the holder of an office that authority must make Maat prevail, hear the complaint and put things back into their right relation.",
                  ", Khounânoup, hombre venido del oasis y víctima de un despojo, dirige reiteradas peticiones al responsable Rensi. Su palabra no solo pide la reparación de un daño particular: recuerda a quien ostenta un cargo que la autoridad debe hacer prevalecer Maat, escuchar la queja y devolver las cosas a su justa relación.",
                  ", Khounânoup, homem vindo do oásis e vítima de um esbulho, dirige ao responsável Rensi petições repetidas. A sua palavra não pede apenas reparação de um dano particular: lembra a quem detém um cargo que a autoridade deve fazer prevalecer Maat, ouvir a queixa e repor as coisas na sua justa relação.",
                )}
              </p>
              <p>
                {c(
                  "Ce récit littéraire du Moyen Empire constitue un témoin majeur de la réflexion kémitique sur la justice, la parole, la responsabilité et le dysfonctionnement de l’autorité. Il ne s’agit pas d’y lire un code de procédure moderne, mais d’y reconnaître une mise en scène ancienne de l’exigence de rectification.",
                  "This literary narrative of the Middle Kingdom is a major witness to Kemetic reflection on justice, speech, responsibility and the dysfunction of authority. It is not a matter of reading a modern code of procedure into it, but of recognizing in it an ancient staging of the requirement of rectification.",
                  "Este relato literario del Imperio Medio constituye un testigo mayor de la reflexión kemítica sobre la justicia, la palabra, la responsabilidad y la disfunción de la autoridad. No se trata de leer en él un código de procedimiento moderno, sino de reconocer una antigua puesta en escena de la exigencia de rectificación.",
                  "Esta narrativa literária do Império Médio constitui uma testemunha maior da reflexão kemítica sobre a justiça, a palavra, a responsabilidade e o disfuncionamento da autoridade. Não se trata de aí ler um código de processo moderno, mas de aí reconhecer uma antiga encenação da exigência de retificação.",
                )}
              </p>
            </div>
            <div className="seuil-witness">
              <h3>
                {c(
                  "Rekhmirê : la charge comme responsabilité de Maât",
                  "Rekhmire: office as responsibility for Maat",
                  "Rekhmire: el cargo como responsabilidad de Maat",
                  "Rekhmire: o cargo como responsabilidade de Maat",
                )}
              </h3>
              <p>
                {c(
                  "Les instructions associées au vizir Rekhmirê, conservées dans sa tombe TT 100, exposent les devoirs attachés à l’exercice de la haute charge : impartialité, écoute du requérant, traitement des affaires selon leur nature et refus de la partialité. La règle de ne pas faire acception des personnes — proches ou inconnues, proches ou éloignées — donne une portée concrète à l’exigence de rectitude.",
                  "The instructions associated with the vizier Rekhmire, preserved in his tomb TT 100, set out the duties attached to the exercise of high office: impartiality, listening to the petitioner, handling cases according to their nature and refusal of partiality. The rule of showing partiality to no one — whether familiar or unknown, near or distant — gives concrete scope to the requirement of rectitude.",
                  "Las instrucciones asociadas al visir Rekhmire, conservadas en su tumba TT 100, exponen los deberes inherentes al ejercicio del alto cargo: imparcialidad, escucha del demandante, tratamiento de los asuntos según su naturaleza y rechazo de la parcialidad. La regla de no hacer acepción de personas — próximas o desconocidas, cercanas o lejanas — da un alcance concreto a la exigencia de rectitud.",
                  "As instruções associadas ao vizir Rekhmire, conservadas na sua tumba TT 100, expõem os deveres ligados ao exercício do alto cargo: imparcialidade, escuta do requerente, tratamento dos assuntos segundo a sua natureza e recusa da parcialidade. A regra de não fazer aceção de pessoas — próximas ou desconhecidas, chegadas ou afastadas — confere um alcance concreto à exigência de retidão.",
                )}
              </p>
              <p>
                {c(
                  "La formule contemporaine « pratiquer Maât (Ir Maât) » employée dans le présent programme est une adaptation doctrinale, non une citation littérale de l’inscription. Elle désigne le passage du principe à sa mise en œuvre dans l’exercice d’une responsabilité.",
                  "The contemporary formula “practising Maat (Ir Maat)” used in the present programme is a doctrinal adaptation, not a literal quotation of the inscription. It designates the passage from the principle to its implementation in the exercise of a responsibility.",
                  "La fórmula contemporánea «practicar Maat (Ir Maat)» empleada en el presente programa es una adaptación doctrinal, no una cita literal de la inscripción. Designa el paso del principio a su puesta en práctica en el ejercicio de una responsabilidad.",
                  "A fórmula contemporânea «praticar Maat (Ir Maat)» empregue no presente programa é uma adaptação doutrinal, não uma citação literal da inscrição. Designa a passagem do princípio à sua aplicação no exercício de uma responsabilidade.",
                )}
              </p>
            </div>
          </section>
          <section className="seuil-doctrine">
            <h2>
              {c(
                "De la matrice principielle à la chaîne fonctionnelle",
                "From the principial matrix to the functional chain",
                "De la matriz principial a la cadena funcional",
                "Da matriz principial à cadeia funcional",
              )}
            </h2>
            <p>
              {c(
                "La reconstruction proposée distingue le principe, sa mise en pratique, l’attribution d’une charge et l’opération de redressement. Elle rend lisible le passage de l’exigence de Maât à la restauration de l’ordre atteint :",
                "The proposed reconstruction distinguishes the principle, its putting into practice, the attribution of an office and the operation of redress. It makes legible the passage from the requirement of Maat to the restoration of the order that has been injured:",
                "La reconstrucción propuesta distingue el principio, su puesta en práctica, la atribución de un cargo y la operación de rectificación. Hace legible el paso de la exigencia de Maat a la restauración del orden lesionado:",
                "A reconstrução proposta distingue o princípio, a sua colocação em prática, a atribuição de um cargo e a operação de reparação. Torna legível a passagem da exigência de Maat à restauração da ordem ofendida:",
              )}
            </p>
            <div className="seuil-functional-chain">
              {c("Maât", "Maat", "Maat", "Maat")} <span>→</span> {c("Ir Maât", "Ir Maat", "Ir Maat", "Ir Maat")} <span>→</span> Oupet <span>→</span>{" "}
              Serekh <span>→</span>{" "}
              {c("Restauration de l’ordre", "Restoration of order", "Restauración del orden", "Restauração da ordem")}
            </div>
            <ul className="seuil-definitions">
              <li>
                <strong>{c("Maât", "Maat", "Maat", "Maat")}</strong>{" "}
                {c(
                  ": principe constitutif de l’ordre juste, de la vérité, de la rectitude et de la cohérence.",
                  ": constitutive principle of just order, truth, rectitude and coherence.",
                  ": principio constitutivo del orden justo, de la verdad, de la rectitud y de la coherencia.",
                  ": princípio constitutivo da ordem justa, da verdade, da retidão e da coerência.",
                )}
              </li>
              <li>
                <strong>{c("Ir Maât", "Ir Maat", "Ir Maat", "Ir Maat")}</strong>{" "}
                {c(
                  ": mise en pratique du principe.",
                  ": putting the principle into practice.",
                  ": puesta en práctica del principio.",
                  ": colocação do princípio em prática.",
                )}
              </li>
              <li>
                <strong>Oupet</strong>{" "}
                {c(
                  ": mission ou charge fonctionnelle à laquelle se rattache une responsabilité.",
                  ": mission or functional office to which a responsibility is attached.",
                  ": misión o cargo funcional al que se vincula una responsabilidad.",
                  ": missão ou encargo funcional a que se associa uma responsabilidade.",
                )}
              </li>
              <li>
                <strong>Serekh</strong>{" "}
                {c(
                  ": fonction de prise en charge du tort et de redressement en vue de restaurer l’ordre atteint.",
                  ": function of taking charge of the wrong and of redress, with a view to restoring the order that has been injured.",
                  ": función de hacerse cargo del daño y de rectificación con vistas a restaurar el orden lesionado.",
                  ": função de tomada a cargo do dano e de reparação com vista a restaurar a ordem ofendida.",
                )}
              </li>
            </ul>
            <p className="seuil-caveat">
              {c(
                "Cette chaîne est une reconstruction fonctionnelle contemporaine à partir de matériaux kémitiques. Elle ne prétend pas reproduire une formule antique unique ni attribuer aux institutions de Kemet les catégories d’une juridiction moderne.",
                "This chain is a contemporary functional reconstruction based on Kemetic materials. It does not claim to reproduce a single ancient formula, nor to attribute to the institutions of Kemet the categories of a modern jurisdiction.",
                "Esta cadena es una reconstrucción funcional contemporánea a partir de materiales kemíticos. No pretende reproducir una única fórmula antigua ni atribuir a las instituciones de Kemet las categorías de una jurisdicción moderna.",
                "Esta cadeia é uma reconstrução funcional contemporânea a partir de materiais kemíticos. Não pretende reproduzir uma única fórmula antiga nem atribuir às instituições de Kemet as categorias de uma jurisdição moderna.",
              )}
            </p>
          </section>
          <section className="seuil-doctrine">
            <h2>
              {c(
                "Le principe et sa formalisation",
                "The principle and its formalization",
                "El principio y su formalización",
                "O princípio e a sua formalização",
              )}
            </h2>
            <p>
              {c(
                "La pyramide Maât–Σ représente l’Architecture Préalable d’Intelligibilité. Elle ne se confond ni avec la Chaîne Reconstructive de la Genèse de l’Intelligibilité, qui expose les moments de constitution du savoir, ni avec la Méthode M, qui intervient dans le mouvement de reconstruction.",
                "The Maat–Σ pyramid represents the Prior Architecture of Intelligibility. It is confused neither with the Reconstructive Chain of the Genesis of Intelligibility, which sets out the moments of the constitution of knowledge, nor with Method M, which intervenes in the movement of reconstruction.",
                "La pirámide Maat–Σ representa la Arquitectura Previa de Inteligibilidad. No se confunde ni con la Cadena Reconstructiva de la Génesis de la Inteligibilidad, que expone los momentos de constitución del saber, ni con el Método M, que interviene en el movimiento de reconstrucción.",
                "A pirâmide Maat–Σ representa a Arquitetura Prévia da Inteligibilidade. Não se confunde nem com a Cadeia Reconstrutiva da Génese da Inteligibilidade, que expõe os momentos de constituição do saber, nem com o Método M, que intervém no movimento de reconstrução.",
              )}
            </p>
            <p>
              {c(
                "Le Seuil invite ainsi à considérer Maât comme principe, Σ comme formalisation structurelle contemporaine, et leur articulation comme objet d’examen scientifique, de discussion et de confrontation critique.",
                "The Threshold thus invites us to consider Maat as principle, Σ as contemporary structural formalization, and their articulation as an object of scientific examination, discussion and critical confrontation.",
                "El Umbral invita así a considerar a Maat como principio, a Σ como formalización estructural contemporánea, y su articulación como objeto de examen científico, de discusión y de confrontación crítica.",
                "O Limiar convida assim a considerar Maat como princípio, Σ como formalização estrutural contemporânea, e a sua articulação como objeto de exame científico, de discussão e de confrontação crítica.",
              )}
            </p>
          </section>
          <div className="seuil-actions">
            <Link className="btn" href="/note-epistemologique">
              {c(
                "Consulter la Note épistémologique",
                "Consult the Epistemological Note",
                "Consultar la Nota epistemológica",
                "Consultar a Nota epistemológica",
              )}
            </Link>
            <Link className="btn secondary" href="/declaration">
              {c(
                "Lire la Déclaration sur Maât",
                "Read the Declaration on Maat",
                "Leer la Declaración sobre Maat",
                "Ler a Declaração sobre Maat",
              )}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

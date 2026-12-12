import { choisir } from "@/lib/choix-langue";
import type { Langue } from "@/payload/localisation";

/**
 * Textes fixes de la lecture des tomes (maître : pages « page-lecture-… » et
 * liste des extraits de « page-ouvrage »), écrits dans le code et choisis par
 * langue. Le français suit mot pour mot le fichier maître du client.
 */
export function textesLectureFixes(langue: Langue) {
  const c = choisir(langue);
  return {
    /** Libellé sous le titre de chaque extrait du lecteur de la page Les ouvrages. */
    extrait: c("Extrait de présentation", "Presentation excerpt", "Extracto de presentación", "Excerto de apresentação"),
    /** Mention sous l'en-tête d'une page de lecture. */
    source: c(
      "Texte reproduit séparément sous son titre propre à partir du document de référence de travail.",
      "Text reproduced separately under its own title from the working reference document.",
      "Texto reproducido por separado bajo su propio título a partir del documento de referencia de trabajo.",
      "Texto reproduzido separadamente sob o seu próprio título a partir do documento de referência de trabalho.",
    ),
    /** Lien de pied de page de lecture. */
    revenir: c(
      "← Revenir à la présentation des deux ouvrages",
      "← Back to the presentation of the two books",
      "← Volver a la presentación de las dos obras",
      "← Voltar à apresentação das duas obras",
    ),
    /** Phrase de l'encart de coupure (en plus du lien vers l'espace utilisateurs). */
    service: c(
      "Connectez-vous à votre espace abonné lorsque le service sera activé sur le site.",
      "Sign in to your subscriber area once the service is activated on the site.",
      "Inicie sesión en su espacio de suscriptor cuando el servicio se active en el sitio.",
      "Inicie sessão no seu espaço de assinante quando o serviço for ativado no site.",
    ),
  };
}

/**
 * Titre de page (H1) de deux textes dont le maître diffère de l'intitulé du
 * sommaire. Les autres textes gardent leur intitulé.
 */
export function titrePageLecture(tome: string, slug: string, langue: Langue): string | null {
  const c = choisir(langue);
  if (tome === "tome-i" && slug === "discours-preliminaire")
    return c(
      "Discours préliminaire — Les Principes Retrouvés",
      "Preliminary Discourse — Les Principes Retrouvés",
      "Discurso preliminar — Les Principes Retrouvés",
      "Discurso preliminar — Les Principes Retrouvés",
    );
  if (tome === "tome-ii" && slug === "chapitre-ii")
    return c(
      "Partie I, chapitre II — La crise de la chose jugée : quand la procédure tue le droit",
      "Part I, chapter II — The crisis of res judicata: when procedure kills the law",
      "Parte I, capítulo II — La crisis de la cosa juzgada: cuando el procedimiento mata el derecho",
      "Parte I, capítulo II — A crise do caso julgado: quando o processo mata o direito",
    );
  return null;
}

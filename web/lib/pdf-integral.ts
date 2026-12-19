/**
 * Textes intégraux en accès libre du Tome II, fournis en PDF par l'auteur
 * (public/docs/tome-ii/). Clé : adresse du texte dans /ouvrage/tome-ii/<texte>.
 * Le PDF commercial complet du Tome II n'est pas sur le site (vendu par Chariow).
 */
const PDF_TOME_II: Record<string, string> = {
  epigraphes: "tome-ii-01-epigraphes.pdf",
  "avant-propos": "tome-ii-02-avant-propos.pdf",
  "introduction-generale": "tome-ii-03-introduction-generale.pdf",
  "chapitre-i": "tome-ii-04-chapitre-i-experience-fondatrice.pdf",
  "chapitre-ii": "tome-ii-05-chapitre-ii-crise-chose-jugee.pdf",
  "chapitre-iii": "tome-ii-06-chapitre-iii-dogme-montesquieu.pdf",
  "chapitre-iv": "tome-ii-07-chapitre-iv-imperium-rectification.pdf",
  "conclusion-generale": "tome-ii-08-conclusion-generale.pdf",
};

/** Adresse du PDF intégral gratuit d'un texte, ou null (Tome I, texte sans PDF). */
export function pdfIntegral(tome: string, slug: string): string | null {
  if (tome !== "tome-ii") return null;
  const fichier = PDF_TOME_II[slug];
  return fichier ? `/docs/tome-ii/${fichier}` : null;
}

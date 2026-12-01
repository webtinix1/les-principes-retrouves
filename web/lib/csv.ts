/**
 * Cellule CSV sûre : guillemets doublés, et toute valeur commençant par
 * = + - @ (ou tabulation / retour chariot) préfixée d'une apostrophe, pour
 * qu'Excel ou LibreOffice ne l'exécutent pas comme une formule (un nom saisi
 * par le public pourrait sinon contenir « =HYPERLINK(...) »).
 */
export function celluleCsv(v: unknown): string {
  let s = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

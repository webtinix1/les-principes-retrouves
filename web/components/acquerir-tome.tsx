import type { OffreTome } from "@/lib/cms";
import Link from "@/components/lien";
import { libelle } from "@/lib/lecture";
import { getTexte } from "@/lib/contenu";
import { TOMES } from "@/lib/librairie/statuts";
import { langueCourante } from "@/lib/i18n-serveur";

/**
 * Bouton « Acquérir le Tome … » (allure `.btn` du prototype V16) : ouvre la
 * page produit Chariow dans un nouvel onglet. N'affiche rien tant que le lien
 * n'est pas renseigné dans le back-office (Boutique › Vente des ouvrages).
 */
export async function AcquerirTome({
  offre,
  etiquette,
  className,
  mention = true,
}: {
  offre?: OffreTome;
  /** « Tome I », « Tome II ». */
  etiquette: string;
  className?: string;
  /** Ligne « Paiement sécurisé via Chariow » sous le bouton. */
  mention?: boolean;
}) {
  const langue = await langueCourante();
  // Fiche de l’ouvrage (librairie) : toujours proposée, y compris sans lien Chariow.
  const slug = (Object.keys(TOMES) as (keyof typeof TOMES)[]).find((k) => TOMES[k] === etiquette);
  const lienFiche = slug ? (
    <p className="note">
      <Link href={`/librairie/${slug}`}>{await getTexte("librairie.fiche.lien_fiche", { tome: etiquette }, langue)}</Link>
    </p>
  ) : null;
  if (!offre) return lienFiche;
  const [bouton, nouvelOnglet, paiement] = await Promise.all([
    libelle("acquerir.bouton", { tome: etiquette }, langue),
    libelle("acquerir.nouvel_onglet", undefined, langue),
    libelle("acquerir.paiement", undefined, langue),
  ]);
  return (
    <div className={className ? `ouvrage-achat ${className}` : "ouvrage-achat"}>
      <a href={offre.lien} target="_blank" rel="noopener noreferrer" className="btn">
        {bouton}
        {offre.prix && ` · ${offre.prix}`}
        <span className="sr-only"> {nouvelOnglet}</span>
      </a>
      {mention && (
        <p className="note">
          {offre.format ? `${offre.format} · ` : ""}
          {paiement}
        </p>
      )}
      {lienFiche}
    </div>
  );
}

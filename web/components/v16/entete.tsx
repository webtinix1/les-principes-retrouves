import Link from "@/components/lien";
import { getNavigation } from "@/lib/navigation-textes";
import { langueCourante } from "@/lib/i18n-serveur";
import { avecPagesAjoutees } from "@/lib/pages-ajoutees";
import { NavigationV16 } from "@/components/v16/navigation";
import { SelecteurLangue } from "@/components/v16/selecteur-langue";

/** Entrée « Librairie » du menu (sans bloc éditable dédié) : libellé par langue. */
const LIBELLE_LIBRAIRIE = { fr: "Librairie", en: "Bookshop", es: "Librería", pt: "Livraria" } as const;

/** En-tête du prototype V16 : filet doré, marque en losange, navigation, sélecteur de langue. */
export async function EnteteV16() {
  const langue = await langueCourante();
  const { pages, textes: t } = await getNavigation(langue);
  return (
    <>
      <div className="topline" />
      <header>
        <div className="header-inner">
          <div className="entete-marque">
            <Link className="brand" href="/" aria-label={t["marque.logo_aria"]}>
              <div className="brand-mark" aria-hidden="true">
                <span>{t["v16.marque_symbole"]}</span>
              </div>
              <div>
                <div className="brand-name">{t["v16.marque_nom"]}</div>
                <div className="brand-sub">{t["v16.marque_devise"]}</div>
              </div>
            </Link>
            <SelecteurLangue langue={langue} aria="Langue · Language · Idioma · Língua" />
          </div>
          <NavigationV16
            pages={avecPagesAjoutees(pages.flatMap((p) => {
              const lien = { page_id: p.page_id, label: p.label, href: p.href };
              // Entrées hors de l'ordre de lecture des pages : la librairie suit
              // « Ouvrages », le blog précède « Espace utilisateurs ».
              if (p.page_id === "ouvrage")
                return [lien, { page_id: "librairie", label: t["menu.librairie"] || LIBELLE_LIBRAIRIE[langue], href: "/librairie" }];
              if (p.page_id === "utilisateurs")
                return [{ page_id: "blog", label: t["menu.blog"] || "Blog", href: "/blog" }, lien];
              return [lien];
            }), langue, (p) => p)}
            menu={t["v16.menu"]}
            aria={t["entete.nav_aria"]}
          />
        </div>
      </header>
    </>
  );
}

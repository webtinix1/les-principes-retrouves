import type { Field, GlobalConfig, GlobalSlug } from "payload";
import { PAGES_BLOCS, type BlocDef, type ListeDef, type PageBlocs } from "@/content/blocs";
import { connecte } from "../access";
import { editeurProse } from "../editeur";
import { revaliderChemins, revaliderSite } from "../revalidation";
import { LISTES_PAR_PAGE } from "./listes";

/**
 * Contenu éditorial des pages doctrinales : un « global » Payload par page,
 * généré depuis le registre `content/blocs/` (une entrée = un champ).
 *
 *   clé "manifeste.diagnostic.corps"  →  global "contenu-manifeste", champ "diagnostic_corps"
 *
 * Les clés du registre restent la référence stable (NE JAMAIS les renommer :
 * le nom du champ, donc la colonne en base, en dérive).
 */

export function slugGlobal(page: PageBlocs): GlobalSlug {
  return `contenu-${page.page.replace(/_/g, "-")}` as GlobalSlug;
}

export function nomChamp(cle: string): string {
  return cle.split(".").slice(1).join("_");
}

/**
 * Nombre maximal de textes par global. Avec trois langues, Payload lit les
 * textes traduisibles d'un global en une seule fonction PostgreSQL, limitée à
 * 100 arguments (2 par champ) : au-delà d'environ 49 champs, la lecture échoue.
 * Une page plus longue est répartie sur plusieurs globals (« Page (2/3) »).
 */
export const MAX_CHAMPS_PAR_GLOBAL = 45;

/** Blocs d'une page répartis par global, sans couper une section si possible. */
export function partiesPage(page: PageBlocs): BlocDef[][] {
  const parties: BlocDef[][] = [[]];
  const sections: BlocDef[][] = [];
  for (const bloc of page.blocs) {
    const derniere = sections.at(-1);
    if (derniere && (derniere[0].aide ?? "") === (bloc.aide ?? "")) derniere.push(bloc);
    else sections.push([bloc]);
  }
  for (const section of sections) {
    for (let i = 0; i < section.length; i += MAX_CHAMPS_PAR_GLOBAL) {
      const morceau = section.slice(i, i + MAX_CHAMPS_PAR_GLOBAL);
      const courante = parties.at(-1)!;
      if (courante.length > 0 && courante.length + morceau.length > MAX_CHAMPS_PAR_GLOBAL) parties.push([...morceau]);
      else courante.push(...morceau);
    }
  }
  return parties;
}

/** Globals d'une page : le premier garde le slug historique, les suivants « -2 », « -3 »… */
export function slugsGlobal(page: PageBlocs): GlobalSlug[] {
  return partiesPage(page).map((_, i) => (i === 0 ? slugGlobal(page) : (`${slugGlobal(page)}-${i + 1}` as GlobalSlug)));
}

/** Global qui porte un bloc donné. */
export function slugGlobalDuBloc(page: PageBlocs, cle: string): GlobalSlug {
  const i = partiesPage(page).findIndex((p) => p.some((b) => b.cle === cle));
  return slugsGlobal(page)[Math.max(i, 0)];
}

function champ(bloc: BlocDef): Field {
  // Le repère de section (`aide`) titre déjà le volet repliable : pas de description.
  const commun = { name: nomChamp(bloc.cle), label: bloc.label };
  return bloc.type === "riche"
    ? { ...commun, type: "richText", editor: editeurProse }
    : {
        ...commun,
        type: "textarea",
        admin: {
          rows: 2,
          ...(bloc.defaut && /\{\w+\}/.test(bloc.defaut)
            ? { description: "Les mots entre accolades ({n}, {tome}…) sont remplacés automatiquement : à conserver." }
            : {}),
        },
      };
}

/** Champ Payload d'une liste structurée du registre. */
export function champListe(l: ListeDef): Field {
  return {
    name: l.nom,
    type: "array",
    label: l.label,
    labels: { singular: l.element ?? "Élément", plural: l.label },
    admin: { initCollapsed: true, ...(l.aide ? { description: l.aide } : {}) },
    fields: l.champs.map((c): Field =>
      c.type === "lignes"
        ? {
            name: c.nom,
            type: "array",
            label: c.label,
            labels: { singular: "Ligne", plural: "Lignes" },
            fields: [{ name: "texte", type: "textarea", label: "Texte", required: true, admin: { rows: 2 } }],
          }
        : c.type === "zone"
          ? { name: c.nom, type: "textarea", label: c.label, admin: { rows: 3 } }
          : { name: c.nom, type: "text", label: c.label },
    ),
  };
}

/** Regroupe les champs consécutifs d'une même section (`aide`) dans un volet repliable. */
function champsParSection(blocs: BlocDef[]): Field[] {
  const sections: { titre: string; blocs: BlocDef[] }[] = [];
  for (const bloc of blocs) {
    const titre = bloc.aide ?? "Contenu";
    const derniere = sections.at(-1);
    if (derniere && derniere.titre === titre) derniere.blocs.push(bloc);
    else sections.push({ titre, blocs: [bloc] });
  }
  return sections.map((s) => ({
    type: "collapsible",
    label: s.titre,
    admin: { initCollapsed: false },
    fields: s.blocs.map(champ),
  }));
}

export const GLOBALS_CONTENU: GlobalConfig[] = PAGES_BLOCS.flatMap((page) => {
  const parties = partiesPage(page);
  const slugs = slugsGlobal(page);
  return parties.map((blocs, i) => globalDePage(page, blocs, slugs[i], i, parties.length));
});

function globalDePage(page: PageBlocs, blocs: BlocDef[], slug: GlobalSlug, i: number, n: number): GlobalConfig {
  return {
  slug,
  label: n > 1 ? `${page.titre} (${i + 1}/${n})` : page.titre,
  admin: {
    group: page.groupe ?? "Pages",
    description:
      page.portee === "site"
        ? "Textes communs à tout le site. Un champ vidé fait revenir le texte d'origine."
        : `Textes de la page ${page.chemin}. Un champ vidé fait revenir le texte d'origine.`,
  },
  access: { read: connecte, update: connecte },
  versions: { max: 30 },
  hooks: {
    afterChange: [() => (page.portee === "site" ? revaliderSite() : revaliderChemins([page.chemin]))],
  },
  fields: [
    ...champsParSection(blocs),
    // Les listes de la page restent sur son premier global.
    ...(i === 0 && (LISTES_PAR_PAGE[page.page] || page.listes?.length)
      ? [
          {
            type: "collapsible" as const,
            label: "Listes",
            admin: {
              description: "Une liste entièrement vidée revient aux données d'origine.",
            },
            fields: [...(LISTES_PAR_PAGE[page.page] ?? []), ...(page.listes ?? []).map(champListe)],
          },
        ]
      : []),
  ],
  };
}

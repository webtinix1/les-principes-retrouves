import type { CollectionConfig, Field, GlobalConfig } from "payload";

/**
 * Site en trois langues : français (langue de référence), anglais, espagnol.
 * Le français est la langue par défaut ; un texte non traduit s'affiche en
 * français (repli), jamais vide.
 */
export const LANGUES = ["fr", "en", "es", "pt"] as const;
export type Langue = (typeof LANGUES)[number];
export const LANGUE_DEFAUT: Langue = "fr";

export const LOCALISATION = {
  locales: [
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "pt", label: "Português" },
  ],
  defaultLocale: LANGUE_DEFAUT,
  fallback: true,
};

/**
 * Champs jamais traduits : identifiants, adresses, liens, références
 * techniques. Tout autre champ texte des contenus publics devient traduisible.
 */
const NON_TRADUITS = new Set([
  "slug",
  "ancre",
  "module_id",
  "ressource_id",
  "autorite_id",
  "concept_id",
  "strate_id",
  "tome",
  "reference_editoriale",
  "couverture_url",
  "lien_chariow",
  "produit_chariow",
  "numero",
  "tarif_b2b",
  "tarif_b2c",
]);

function localiserChamps(champs: Field[]): Field[] {
  return champs.map((f): Field => {
    if ("fields" in f && Array.isArray(f.fields)) {
      return { ...f, fields: localiserChamps(f.fields) } as Field;
    }
    if (f.type === "tabs") {
      return { ...f, tabs: f.tabs.map((t) => ({ ...t, fields: localiserChamps(t.fields) })) };
    }
    if (f.type === "blocks") {
      return { ...f, blocks: f.blocks.map((b) => ({ ...b, fields: localiserChamps(b.fields) })) };
    }
    if ((f.type === "text" || f.type === "textarea" || f.type === "richText") && !NON_TRADUITS.has(f.name)) {
      return { ...f, localized: true };
    }
    return f;
  });
}

/** Rend traduisibles les champs texte d'une collection de contenu public. */
export function traduisible<T extends CollectionConfig | GlobalConfig>(config: T): T {
  return { ...config, fields: localiserChamps(config.fields) };
}

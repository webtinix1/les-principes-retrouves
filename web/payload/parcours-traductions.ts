import type { Field, Payload } from "payload";

/**
 * Parcours des champs traduisibles (localized) d'un document Payload.
 * Partagé par l'extraction des textes et par la migration qui écrit les
 * traductions : on ne touche qu'aux chaînes de champs localisés (texte,
 * zone de texte, et nœuds texte des champs riches Lexical).
 */

type Obj = Record<string, unknown>;
const estObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);

/** Chaîne digne d'être traduite (contient au moins une lettre). */
export const aTraduire = (s: unknown): s is string => typeof s === "string" && /\p{L}/u.test(s);

/** Applique `f` à chaque nœud texte d'un état Lexical ; renvoie une copie. */
function lexical(v: unknown, f: (s: string) => string): unknown {
  if (Array.isArray(v)) return v.map((x) => lexical(x, f));
  if (!estObj(v)) return v;
  const copie: Obj = {};
  for (const [k, x] of Object.entries(v)) copie[k] = k === "text" && v.type === "text" && aTraduire(x) ? f(x) : lexical(x, f);
  return copie;
}

/**
 * Copie de `donnees` dans laquelle chaque chaîne d'un champ localisé est passée
 * dans `f` (les autres valeurs sont reprises telles quelles).
 */
export function transformer(champs: Field[], donnees: unknown, f: (s: string) => string, localise = false): unknown {
  if (!estObj(donnees)) return donnees;
  const sortie: Obj = { ...donnees };
  for (const champ of champs) {
    if (champ.type === "tabs") {
      for (const onglet of champ.tabs) {
        if ("name" in onglet && onglet.name) {
          sortie[onglet.name] = transformer(onglet.fields, sortie[onglet.name], f, localise || Boolean(onglet.localized));
        } else Object.assign(sortie, transformer(onglet.fields, sortie, f, localise));
      }
      continue;
    }
    if (!("name" in champ) || !champ.name) {
      if ("fields" in champ && Array.isArray(champ.fields)) Object.assign(sortie, transformer(champ.fields, sortie, f, localise));
      continue;
    }
    const loc = localise || Boolean((champ as { localized?: boolean }).localized);
    const v = sortie[champ.name];
    if (v === null || v === undefined) continue;
    switch (champ.type) {
      case "text":
      case "textarea":
        if (loc && aTraduire(v)) sortie[champ.name] = f(v);
        break;
      case "richText":
        if (loc) sortie[champ.name] = lexical(v, f);
        break;
      case "group":
        sortie[champ.name] = transformer(champ.fields, v, f, loc);
        break;
      case "array":
        if (Array.isArray(v)) sortie[champ.name] = v.map((ligne) => transformer(champ.fields, ligne, f, loc));
        break;
      case "blocks":
        if (Array.isArray(v))
          sortie[champ.name] = v.map((b) => {
            const def = champ.blocks.find((x) => x.slug === (b as Obj)?.blockType);
            return def ? transformer(def.fields, b, f, loc) : b;
          });
        break;
      default:
        break;
    }
  }
  return sortie;
}

/** Chaînes des champs localisés d'un document (dans l'ordre). */
export function chaines(champs: Field[], donnees: unknown): string[] {
  const out: string[] = [];
  transformer(champs, donnees, (s) => (out.push(s), s));
  return out;
}

/** Documents de contenu traduisibles : globals et collections, avec leurs champs. */
export function cibles(payload: Payload) {
  const globals = payload.config.globals
    .filter((g) => JSON.stringify(g.fields).includes('"localized":true'))
    .map((g) => ({ type: "global" as const, slug: g.slug, fields: g.fields }));
  const collections = payload.config.collections
    .filter((c) => JSON.stringify(c.fields).includes('"localized":true'))
    .map((c) => ({ type: "collection" as const, slug: c.slug, fields: c.fields }));
  return { globals, collections };
}

/**
 * Données à écrire dans la langue cible : chaque chaîne d'un champ localisé
 * reçoit sa traduction (dictionnaire « texte français → traduction ») si la
 * langue cible est encore vide à cet endroit. Une traduction déjà saisie n'est
 * jamais écrasée. Un champ riche n'est rempli que si TOUS ses textes ont une
 * traduction (jamais de paragraphe à moitié traduit). Renvoie aussi le nombre
 * de textes remplis et manquants.
 *
 * Exception, limitée aux textes français listés dans `reecrites` : quand un
 * texte français a été réécrit (maquettes V74/V90), la base garde l'ancienne
 * traduction de l'ANCIEN texte, qui n'est ni vide ni une copie du français et
 * ne serait donc jamais remplacée. Pour ces seuls textes, la traduction du
 * dictionnaire remplace la valeur de la langue cible (un champ riche n'est
 * réécrit que si tous ses textes ont une traduction). Les autres textes
 * suivent la règle générale : une traduction saisie n'est jamais écrasée.
 */
export function remplir(
  champs: Field[],
  fr: unknown,
  cible: unknown,
  dico: Record<string, string>,
  reecrites: ReadonlySet<string> = new Set(),
): { donnees: unknown; remplis: number; manquants: number } {
  let remplis = 0;
  let manquants = 0;
  const parcourir = (fs: Field[], f: unknown, c: unknown, localise: boolean): unknown => {
    if (!estObj(f)) return f;
    const co = estObj(c) ? c : {};
    const sortie: Obj = { ...f };
    for (const champ of fs) {
      if (champ.type === "tabs") {
        for (const onglet of champ.tabs) {
          if ("name" in onglet && onglet.name)
            sortie[onglet.name] = parcourir(onglet.fields, f[onglet.name], co[onglet.name], localise || Boolean(onglet.localized));
          else Object.assign(sortie, parcourir(onglet.fields, sortie, co, localise));
        }
        continue;
      }
      if (!("name" in champ) || !champ.name) {
        if ("fields" in champ && Array.isArray(champ.fields)) Object.assign(sortie, parcourir(champ.fields, sortie, co, localise));
        continue;
      }
      const loc = localise || Boolean((champ as { localized?: boolean }).localized);
      const v = f[champ.name];
      const vc = co[champ.name];
      if (v === null || v === undefined) continue;
      switch (champ.type) {
        case "text":
        case "textarea":
          if (!loc) break;
          // Texte français réécrit : l'ancienne traduction est remplacée par celle du nouveau texte.
          if (aTraduire(v) && reecrites.has(v) && dico[v]) {
            sortie[champ.name] = dico[v];
            if (vc !== dico[v]) remplis++;
          }
          // Une copie exacte du français n'est pas une traduction : elle est remplacée.
          else if (aTraduire(vc) && vc !== v) sortie[champ.name] = vc;
          else if (aTraduire(v) && dico[v]) (sortie[champ.name] = dico[v]), remplis++;
          else if (aTraduire(v)) (sortie[champ.name] = null), manquants++;
          break;
        case "richText": {
          if (!loc) break;
          const textes = [] as string[];
          lexical(v, (s) => (textes.push(s), s));
          const reecrit = textes.some((s) => reecrites.has(s));
          if (!reecrit && vc && estObj(vc) && JSON.stringify(vc) !== JSON.stringify(v)) {
            sortie[champ.name] = vc;
            break;
          }
          if (textes.every((s) => dico[s])) {
            const traduit = lexical(v, (s) => dico[s]);
            if (JSON.stringify(vc) !== JSON.stringify(traduit)) remplis += textes.length;
            sortie[champ.name] = traduit;
          } else if (reecrit && vc && estObj(vc) && JSON.stringify(vc) !== JSON.stringify(v)) {
            // Réécrit mais pas entièrement traduit : on garde l'existant plutôt que de vider.
            sortie[champ.name] = vc;
            manquants += textes.filter((s) => !dico[s]).length;
          } else {
            sortie[champ.name] = null;
            manquants += textes.filter((s) => !dico[s]).length;
          }
          break;
        }
        case "group":
          sortie[champ.name] = parcourir(champ.fields, v, vc, loc);
          break;
        case "array":
          if (Array.isArray(v))
            sortie[champ.name] = v.map((ligne, i) => {
              const lc = Array.isArray(vc) ? (vc.find((x) => estObj(x) && x.id === (ligne as Obj)?.id) ?? vc[i]) : undefined;
              return parcourir(champ.fields, ligne, lc, loc);
            });
          break;
        case "blocks":
          if (Array.isArray(v))
            sortie[champ.name] = v.map((b, i) => {
              const def = champ.blocks.find((x) => x.slug === (b as Obj)?.blockType);
              const bc = Array.isArray(vc) ? vc[i] : undefined;
              return def ? parcourir(def.fields, b, bc, loc) : b;
            });
          break;
        default:
          break;
      }
    }
    return sortie;
  };
  const donnees = parcourir(champs, fr, cible, false);
  return { donnees, remplis, manquants };
}

/* ── Écriture des traductions (migrations de contenu) ── */

const SYSTEME = ['id', 'createdAt', 'updatedAt', 'globalType', '_status']

function sansSysteme(d: unknown): Record<string, unknown> {
  const o = { ...(d as Record<string, unknown>) }
  for (const k of SYSTEME) delete o[k]
  return o
}

/**
 * Remplit l'anglais et l'espagnol de tous les contenus traduisibles à partir
 * des dictionnaires « texte français → traduction » (voir `remplir`).
 * `options.reecrites` : textes français réécrits dont la traduction existante
 * (celle de l'ancien texte) doit être remplacée.
 */
export async function appliquerTraductions(
  payload: Payload,
  DICOS: Partial<Record<"en" | "es" | "pt", Record<string, string>>>,
  options: { reecrites?: readonly string[] } = {},
): Promise<void> {
  const reecrites = new Set(options.reecrites ?? [])
  const { globals, collections } = cibles(payload)
  const langues = Object.keys(DICOS) as (keyof typeof DICOS)[]
  const bilan = Object.fromEntries(langues.map((l) => [l, { remplis: 0, manquants: 0, erreurs: 0 }])) as Record<string, { remplis: number; manquants: number; erreurs: number }>

  for (const langue of langues) {
    const dico = DICOS[langue] ?? {}
    const b = bilan[langue]

    for (const g of globals) {
      try {
        const fr = await payload.findGlobal({ slug: g.slug as never, locale: 'fr', fallbackLocale: false as never, depth: 0 })
        const cible = await payload.findGlobal({ slug: g.slug as never, locale: langue, fallbackLocale: false as never, depth: 0 })
        const r = remplir(g.fields, fr, cible, dico, reecrites)
        b.manquants += r.manquants
        if (r.remplis === 0) continue
        await payload.updateGlobal({ slug: g.slug as never, locale: langue, data: sansSysteme(r.donnees) as never, depth: 0 })
        b.remplis += r.remplis
      } catch (err) {
        b.erreurs++
        payload.logger.warn(`Traductions ${langue} : global ${g.slug} non rempli (${(err as Error).message})`)
      }
    }

    for (const c of collections) {
      let docs: unknown[] = []
      try {
        docs = (
          await payload.find({
            collection: c.slug as never,
            locale: 'fr',
            fallbackLocale: false as never,
            depth: 0,
            pagination: false,
          })
        ).docs
      } catch (err) {
        // Schéma de la collection pas encore à jour à ce stade des migrations
        // (colonnes ajoutées par une migration suivante) : base vide, rien à traduire.
        b.erreurs++
        payload.logger.warn(`Traductions ${langue} : collection ${c.slug} ignorée (${(err as Error).message.slice(0, 120)})`)
        continue
      }
      for (const fr of docs as { id: string | number }[]) {
        try {
          const cible = await payload.findByID({
            collection: c.slug as never,
            id: fr.id,
            locale: langue,
            fallbackLocale: false as never,
            depth: 0,
          })
          const r = remplir(c.fields, fr, cible, dico, reecrites)
          b.manquants += r.manquants
          if (r.remplis === 0) continue
          await payload.update({
            collection: c.slug as never,
            id: fr.id,
            locale: langue,
            data: sansSysteme(r.donnees) as never,
            depth: 0,
          })
          b.remplis += r.remplis
        } catch (err) {
          b.erreurs++
          payload.logger.warn(`Traductions ${langue} : ${c.slug} ${fr.id} non rempli (${(err as Error).message})`)
        }
      }
    }
  }
  payload.logger.info(`Traductions : ${JSON.stringify(bilan)}`)
}


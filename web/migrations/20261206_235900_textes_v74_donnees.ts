import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import type { GlobalSlug } from 'payload'
import { LISTE_PAR_CLE, PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc, slugsGlobal } from '@/payload/globals/contenu'
import donnees from '../content/textes-v74.json'

/**
 * Textes français alignés sur la maquette V74 (pages Institution, Constitution,
 * Manifeste, Note épistémologique, Ouvrage, Laboratoire, Concepts, Transmission,
 * Déclaration, Blog et Accueil).
 *
 * Données seulement (les nouveaux champs sont créés par la migration de schéma
 * précédente). Les pages servent le texte du back-office dès qu'il diffère du
 * texte d'origine : il faut donc écrire le NOUVEAU français en base, sans quoi
 * l'ancien texte resterait affiché. Seule la langue « fr » est écrite : les
 * traductions EN / ES / PT existantes sont conservées (un texte dont le
 * français a changé garde son ancienne traduction jusqu'à la prochaine passe
 * de traduction).
 *
 * Les listes sont mises à jour ligne à ligne en conservant les identifiants
 * des lignes existantes (donc leurs traductions) ; une liste encore vide en
 * base est laissée telle quelle (l'amorçage la remplit depuis le code).
 */

type Obj = Record<string, unknown>
type LigneListe = { de: number | null; valeurs: Record<string, string | string[]> }

const D = donnees as unknown as {
  simples: Record<string, string>
  riches: Record<string, unknown>
  listes: Record<string, LigneListe[]>
}

const SYSTEME = ['id', 'createdAt', 'updatedAt', 'globalType', '_status']

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  // 1. Textes simples et riches, regroupés par global.
  const parGlobal = new Map<GlobalSlug, Obj>()
  const ajouter = (cle: string, valeur: unknown) => {
    const page = PAGE_PAR_CLE.get(cle)
    // Bloc retiré depuis du registre (page réécrite sur une maquette ultérieure) : rien à écrire.
    if (!page) {
      payload.logger.info(`Textes V74 : bloc ${cle} retiré du registre, ignoré`)
      return
    }
    const slug = slugGlobalDuBloc(page, cle)
    parGlobal.set(slug, { ...(parGlobal.get(slug) ?? {}), [nomChamp(cle)]: valeur })
  }
  for (const [cle, v] of Object.entries(D.simples)) ajouter(cle, v)
  for (const [cle, v] of Object.entries(D.riches)) ajouter(cle, v)

  for (const [slug, data] of parGlobal) {
    await payload.updateGlobal({ slug, locale: 'fr', data: data as never, depth: 0 })
    payload.logger.info(`Textes V74 : ${slug} (${Object.keys(data).length} champ(s))`)
  }

  // 2. Listes : lignes mises à jour en place, identifiants conservés.
  for (const [cle, lignes] of Object.entries(D.listes)) {
    const entree = LISTE_PAR_CLE.get(cle)
    if (!entree) throw new Error(`Liste inconnue du registre : ${cle}`)
    const { page, liste } = entree
    const slug = slugsGlobal(page)[0]
    const actuel = (await payload.findGlobal({
      slug,
      locale: 'fr',
      fallbackLocale: false as never,
      depth: 0,
    })) as unknown as Obj
    const existantes = actuel[liste.nom]
    if (!Array.isArray(existantes) || existantes.length === 0) {
      payload.logger.info(`Textes V74 : liste ${cle} vide en base, laissée à l'amorçage.`)
      continue
    }
    const anciennes = existantes as Obj[]
    const utilisees = new Set<number>()
    const nouvelles = lignes.map((l) => {
      const base = l.de !== null ? anciennes[l.de] : undefined
      if (base && l.de !== null) utilisees.add(l.de)
      const ligne: Obj = base?.id ? { id: base.id } : {}
      for (const c of liste.champs) {
        const v = l.valeurs[c.nom]
        if (c.type === 'lignes') {
          const anc = Array.isArray(base?.[c.nom]) ? (base![c.nom] as Obj[]) : []
          ligne[c.nom] = ((v as string[]) ?? []).map((texte, i) => (anc[i]?.id ? { id: anc[i].id, texte } : { texte }))
        } else ligne[c.nom] = v ?? ''
      }
      return ligne
    })
    // Les lignes du back-office que la maquette ne remplace pas sont conservées en fin de liste.
    anciennes.forEach((a, i) => {
      if (!utilisees.has(i)) nouvelles.push(a)
    })
    for (const k of SYSTEME) delete (actuel as Obj)[k]
    await payload.updateGlobal({ slug, locale: 'fr', data: { [liste.nom]: nouvelles } as never, depth: 0 })
    payload.logger.info(`Textes V74 : liste ${cle} (${lignes.length} ligne(s))`)
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les textes restent modifiables au back-office.
  payload.logger.info('Textes V74 : rien à annuler.')
}

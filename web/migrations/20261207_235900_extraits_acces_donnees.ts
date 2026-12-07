import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc } from '@/payload/globals/contenu'
import donnees from '../content/extraits-v90.json'

/**
 * Textes en accès libre des deux tomes : extraits publics alignés sur la
 * maquette, arrêtés à leur coupure.
 *
 * Données seulement (les champs « intitulé » et « suite réservée » sont créés
 * par la migration de schéma précédente). La collection « Textes des tomes »
 * n'est amorcée que lorsqu'elle est vide : la base de production garde donc
 * les textes d'avant, qu'il faut remplacer ici.
 *   - un texte existant (tome + adresse) reçoit en français son titre, son
 *     intitulé, sa rubrique, son extrait et sa partie publique (corps arrêté à
 *     la coupure) : le texte réservé qu'il contenait éventuellement est retiré ;
 *   - un texte absent est créé, dans la partie et au rang de son prédécesseur
 *     dans le sommaire (les rangs suivants sont décalés d'un cran) ;
 *   - aucun texte n'est supprimé ; les textes hors liste (ex. les épigraphes)
 *     ne changent que de rubrique et d'extrait.
 * Seule la langue « fr » est écrite : le corps étant remplacé, les anciennes
 * versions EN / ES / PT du corps disparaissent et le français s'affiche à la
 * place (repli), si bien que le texte réservé ne subsiste dans aucune langue.
 *
 * Le chapeau sous le lecteur de la page Les ouvrages est mis à jour s'il porte
 * encore son texte d'origine (un texte modifié au back-office est conservé).
 */

type Bloc = { t: 'p' | 'h'; x: string; n?: 3 | 4 }
type Texte = {
  tome: 'tome-i' | 'tome-ii'
  slug: string
  precedent: string | null
  titre: string
  intitule: string | null
  etiquette: string
  extrait: string
  suite_reservee: boolean
  blocs: Bloc[]
}
type Doc = { id: string | number; slug?: string; partie?: number; ordre?: number }

const TEXTES = donnees as unknown as Texte[]

const ANCIEN_CHAPEAU =
  'Les textes liminaires, les chapitres sélectionnés et les conclusions sont accessibles dans leur intégralité. Chaque extrait ouvre directement le texte auquel il se rapporte.'
const NOUVEAU_CHAPEAU =
  'Les textes liminaires, les chapitres sélectionnés et les conclusions sont proposés en extraits ; la suite appartient aux éditions complètes. Chaque extrait ouvre directement le texte auquel il se rapporte.'

const blocPayload = (b: Bloc) =>
  b.t === 'h'
    ? { blockType: 'intertitre' as const, texte: b.x, niveau: b.n === 4 ? ('4' as const) : ('3' as const) }
    : { blockType: 'paragraphe' as const, texte: b.x }

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const tome of ['tome-i', 'tome-ii'] as const) {
    const lister = async () =>
      (
        await payload.find({
          collection: 'textes-lecture',
          where: { tome: { equals: tome } },
          sort: 'ordre',
          pagination: false,
          depth: 0,
          locale: 'fr',
          fallbackLocale: false as never,
        })
      ).docs as unknown as Doc[]

    // Collection vide pour ce tome : l'amorçage la remplit depuis le code (déjà à jour).
    if ((await lister()).length === 0) continue
    for (const t of TEXTES.filter((x) => x.tome === tome)) {
      const docs = await lister()
      const existant = docs.find((d) => d.slug === t.slug)
      const commun = {
        titre: t.titre,
        etiquette: t.etiquette,
        extrait: t.extrait,
        ...(t.suite_reservee ? { intitule: t.intitule ?? '', suite_reservee: true, blocs: t.blocs.map(blocPayload) } : {}),
      }
      if (existant) {
        await payload.update({
          collection: 'textes-lecture',
          id: existant.id,
          data: commun as never,
          locale: 'fr',
          depth: 0,
        })
        payload.logger.info(`Extraits : ${tome}/${t.slug} mis à jour`)
        continue
      }
      // Nouveau texte : après son prédécesseur, dans la même partie.
      const pred = docs.find((d) => d.slug === t.precedent)
      const partie = Number(pred?.partie ?? docs[0]?.partie ?? 1)
      const ordre = pred ? Number(pred.ordre ?? 0) + 1 : 0
      for (const d of docs.filter((d) => Number(d.partie ?? 1) === partie && Number(d.ordre ?? 0) >= ordre)) {
        await payload.update({
          collection: 'textes-lecture',
          id: d.id,
          data: { ordre: Number(d.ordre ?? 0) + 1 },
          locale: 'fr',
          depth: 0,
        })
      }
      await payload.create({
        collection: 'textes-lecture',
        data: { tome, slug: t.slug, partie, ordre, sous_titre: '', ...commun } as never,
        locale: 'fr',
        depth: 0,
      })
      payload.logger.info(`Extraits : ${tome}/${t.slug} créé (partie ${partie}, rang ${ordre})`)
    }
  }

  // Chapeau sous le lecteur : mis à jour seulement s'il porte encore le texte d'origine.
  const cle = 'ouvrage.lecteur.note'
  const page = PAGE_PAR_CLE.get(cle)
  if (!page) throw new Error(`Bloc inconnu du registre : ${cle}`)
  const slug = slugGlobalDuBloc(page, cle)
  const champ = nomChamp(cle)
  const actuel = (await payload.findGlobal({
    slug,
    locale: 'fr',
    fallbackLocale: false as never,
    depth: 0,
  })) as unknown as Record<string, unknown>
  const valeur = actuel[champ]
  if (typeof valeur === 'string' && valeur.trim() === ANCIEN_CHAPEAU) {
    await payload.updateGlobal({ slug, locale: 'fr', data: { [champ]: NOUVEAU_CHAPEAU } as never, depth: 0 })
    payload.logger.info('Extraits : chapeau du lecteur mis à jour')
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les textes restent modifiables au back-office.
  payload.logger.info('Extraits : rien à annuler.')
}

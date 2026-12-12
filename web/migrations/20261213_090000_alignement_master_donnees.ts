import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { PAGE_PAR_CLE } from '@/content/blocs'
import { nomChamp, slugGlobalDuBloc } from '@/payload/globals/contenu'

/**
 * Alignement sur le fichier maître du client : textes français (données
 * seulement, aucun champ créé).
 *
 * Les pages servent le texte du back-office dès qu'il diffère du texte
 * d'origine : une base qui porte encore l'ancien texte garderait donc
 * l'ancien affichage malgré le nouveau texte du code. Chaque texte ci-dessous
 * n'est remplacé que s'il est vide ou s'il porte encore l'un des textes posés
 * par une version précédente (un texte modifié au back-office est conservé).
 * Seule la langue « fr » est écrite ; les traductions sont reprises par la
 * migration suivante.
 *
 *   - Les ouvrages : titre et chapeau de la section « Lectures intégrales en
 *     accès libre », et chapeau sous le lecteur (le texte posé par la migration
 *     « extraits_acces_donnees » est remis à celui du maître) ;
 *   - Lecture des tomes : lien « ← Retour aux ouvrages » et surtitre
 *     « {tome} · Extrait de lecture » ;
 *   - Blog : surtitre, titre, texte d'introduction et message « aucun article »
 *     (non repris par l'alignement V74, la base gardait les textes d'origine).
 */
type Remplacement = { cle: string; nouveau: string; anciens: string[] }

const REMPLACEMENTS: Remplacement[] = [
  {
    cle: 'ouvrage.acces.titre',
    nouveau: 'Lectures intégrales en accès libre',
    anciens: ['Extraits en accès libre'],
  },
  {
    cle: 'ouvrage.acces.chapeau',
    nouveau:
      'Pour approfondir la découverte, certains textes des deux ouvrages sont proposés dans leur intégralité. Ces lectures autonomes ne remplacent pas les éditions complètes.',
    anciens: [
      'Pour approfondir la découverte, certains textes des deux ouvrages sont proposés en extraits. Ces lectures autonomes ne remplacent pas les éditions complètes.',
    ],
  },
  {
    cle: 'ouvrage.lecteur.note',
    nouveau:
      'Les textes liminaires, les chapitres sélectionnés et les conclusions sont accessibles dans leur intégralité. Chaque extrait ouvre directement le texte auquel il se rapporte.',
    anciens: [
      'Les textes liminaires, les chapitres sélectionnés et les conclusions sont proposés en extraits ; la suite appartient aux éditions complètes. Chaque extrait ouvre directement le texte auquel il se rapporte.',
    ],
  },
  { cle: 'site_lecture.navigation.ouvrages', nouveau: '← Retour aux ouvrages', anciens: ['← Les ouvrages'] },
  {
    cle: 'site_lecture.texte.position',
    nouveau: '{tome} · Extrait de lecture',
    anciens: ['{tome} · Texte {n} sur {total}'],
  },
  { cle: 'blog.index.surtitre', nouveau: 'PUBLICATIONS · ANALYSES · CONTRIBUTIONS', anciens: ['Les Principes Retrouvés'] },
  { cle: 'blog.index.titre', nouveau: 'Le Blog', anciens: ['Le blog'] },
  {
    cle: 'blog.index.texte',
    nouveau:
      'Un espace de publication consacré aux articles achevés, aux analyses et aux contributions éditoriales autour des Principes Retrouvés.',
    anciens: ['Tous les articles, du plus récent au plus ancien.'],
  },
  {
    cle: 'blog.index.vide',
    nouveau:
      'Aucun article n’est encore publié dans cette rubrique. Les publications apparaîtront ici après leur validation et leur mise en ligne depuis le back-office.',
    anciens: ['Aucun article n’est encore publié.'],
  },
]

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const r of REMPLACEMENTS) {
    const page = PAGE_PAR_CLE.get(r.cle)
    if (!page) throw new Error(`Bloc inconnu du registre : ${r.cle}`)
    const slug = slugGlobalDuBloc(page, r.cle)
    const champ = nomChamp(r.cle)
    const actuel = (await payload.findGlobal({
      slug,
      locale: 'fr',
      fallbackLocale: false as never,
      depth: 0,
    })) as unknown as Record<string, unknown>
    const valeur = typeof actuel?.[champ] === 'string' ? (actuel[champ] as string).trim() : ''
    if (valeur === r.nouveau) continue
    if (valeur === '' || r.anciens.includes(valeur)) {
      await payload.updateGlobal({ slug, locale: 'fr', data: { [champ]: r.nouveau } as never, depth: 0 })
      payload.logger.info(`Alignement maître : ${r.cle} mis à jour`)
    } else {
      payload.logger.info(`Alignement maître : ${r.cle} modifié au back-office, conservé`)
    }
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Données seulement : les textes restent modifiables au back-office.
  payload.logger.info('Alignement maître : rien à annuler.')
}

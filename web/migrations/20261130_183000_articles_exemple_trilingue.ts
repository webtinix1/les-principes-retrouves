import path from 'path'
import { existsSync } from 'fs'
import type { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Trois articles d'exemple du blog, mis en avant sur le Fronton. Leur texte
 * reprend celui des pages du site (Les ouvrages, Le Laboratoire) ; ils sont
 * modifiables ou supprimables dans le back-office (Blog › Articles).
 * Aucune modification du schéma. Un article dont l'adresse existe déjà n'est
 * pas recréé.
 */

type Noeud = Record<string, unknown>

const texte = (t: string): Noeud => ({ type: 'text', version: 1, text: t, format: 0, detail: 0, mode: 'normal', style: '' })
const lien = (t: string, url: string): Noeud => ({
  type: 'link',
  version: 3,
  format: '',
  indent: 0,
  direction: 'ltr',
  fields: { linkType: 'custom', url, newTab: false },
  children: [texte(t)],
})
const para = (...enfants: (string | Noeud)[]): Noeud => ({
  type: 'paragraph',
  version: 1,
  format: '',
  indent: 0,
  direction: 'ltr',
  textFormat: 0,
  children: enfants.map((e) => (typeof e === 'string' ? texte(e) : e)),
})
const corps = (...paragraphes: Noeud[]) => ({
  root: { type: 'root', version: 1, format: '', indent: 0, direction: 'ltr', children: paragraphes },
})

const ARTICLES = [
  {
    slug: 'maat-theorie-de-l-intelligibilite-l-ouvrage-fondateur',
    titre: 'Maât : théorie de l’intelligibilité, l’ouvrage fondateur',
    chapo:
      'Le premier mouvement du diptyque : Architecture Préalable, pyramide Maât–Σ, genèse de la connaissance, principe de Non-Perte, Méthode M, Organon et Science Métamoderne.',
    image: { fichier: 'embleme-maat.webp', alt: 'Emblème graphique de Maât : plume centrale dorée et ailes déployées sur fond bleu nuit.' },
    date: '2026-11-30T12:00:00.000Z',
    corps: corps(
      para(
        'Le Tome I — Maât : théorie de l’intelligibilité établit l’architecture théorique, la genèse de la connaissance, le Canon de la découverte, le principe de Non-Perte, la Méthode M et la fonction de l’Organon.',
      ),
      para(
        '« Il est des moments où une civilisation ne souffre pas d’un manque de connaissances, mais d’une difficulté plus profonde : elle ne sait plus suffisamment relier ce qu’elle sait. » (Discours préliminaire)',
      ),
      para(
        'Le discours préliminaire, l’introduction générale, des chapitres sélectionnés et la conclusion générale sont accessibles dans leur intégralité sur la page ',
        lien('Les ouvrages', '/ouvrage'),
        '.',
      ),
    ),
  },
  {
    slug: 'le-laboratoire-trois-requetes-trois-reponses',
    titre: 'Le Laboratoire : trois requêtes, trois réponses',
    chapo:
      'Le Laboratoire constitue l’espace d’application de la théorie. Le Tome II en représente la première application juridictionnelle développée.',
    image: {
      fichier: 'balance-maat.webp',
      alt: 'Balance de Maât : balance dorée portant MAÂT, avec les plateaux Vérité (Rigueur) et Justice (Équité).',
    },
    date: '2026-11-29T12:00:00.000Z',
    corps: corps(
      para(
        'La démarche ne plaque pas une conclusion sur les faits : elle part d’un dossier déterminé, distingue les réponses juridictionnelles, formule ensuite la question scientifique et construit progressivement ses outils conceptuels et pratiques.',
      ),
      para(
        'Le matériau empirique initial réunit trois requêtes portant sur la loi n° 2-2000 du 1er février 2000 portant organisation de la pêche maritime, introduites entre le 23 juin 2022 et le 3 août 2023. Les différences de requérants, de moyens et de motifs y sont conservées.',
      ),
      para('Le détail des trois décisions et le constat de méthode qui en découle sont présentés sur la page ', lien('Le Laboratoire', '/laboratoire'), '.'),
    ),
  },
  {
    slug: 'lire-avant-d-acquerir-le-diptyque-en-acces-libre',
    titre: 'Lire avant d’acquérir : le diptyque en accès libre',
    chapo:
      'Deux ouvrages autonomes et complémentaires. Des extraits substantiels permettent d’entrer dans leur démarche avant l’acquisition.',
    image: {
      fichier: 'pyramide-maat-sigma.webp',
      alt: 'Pyramide canonique de Maât–Σ : architecture préalable de l’intelligibilité.',
    },
    date: '2026-11-28T12:00:00.000Z',
    corps: corps(
      para(
        'Le Tome I établit la théorie de l’intelligibilité. Le Tome II — La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel — en confronte la portée dans le champ du droit constitutionnel.',
      ),
      para(
        'Les textes liminaires, les chapitres sélectionnés et les conclusions sont accessibles dans leur intégralité. Chaque extrait ouvre directement le texte auquel il se rapporte.',
      ),
      para(
        'Ces deux ouvrages forment le premier corpus public du programme encyclopédique. Leurs fiches, formats et prix sont réunis à ',
        lien('la librairie', '/librairie'),
        '.',
      ),
    ),
  },
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const a of ARTICLES) {
    const existe = await payload.find({ collection: 'articles', where: { slug: { equals: a.slug } }, limit: 1, depth: 0, req })
    if (existe.docs.length) continue

    let image: string | undefined
    const fichier = path.resolve(process.cwd(), 'public/v16', a.image.fichier)
    if (existsSync(fichier)) {
      try {
        const media = await payload.create({ collection: 'medias', data: { alt: a.image.alt }, filePath: fichier, req })
        image = media.id as string
      } catch (err) {
        payload.logger.warn(`[articles d'exemple] image ${a.image.fichier} non importée : ${(err as Error).message}`)
      }
    }

    await payload.create({
      collection: 'articles',
      req,
      data: {
        titre: a.titre,
        slug: a.slug,
        chapo: a.chapo,
        corps: a.corps as never,
        image,
        statut: 'publie',
        mis_en_avant: true,
        date_publication: a.date,
      },
    })
  }
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({
    collection: 'articles',
    where: { slug: { in: ARTICLES.map((a) => a.slug) } },
    req,
  })
}

import * as migration_20261103_140410_initial from './20261103_140410_initial';
import * as migration_20261103_160330_listes_et_pages_legales from './20261103_160330_listes_et_pages_legales';
import * as migration_20261116_191017_vente_ouvrages from './20261116_191017_vente_ouvrages';
import * as migration_20261116_235821_textes_editables from './20261116_235821_textes_editables';
import * as migration_20261126_135434_refresh_prototype_v16 from './20261126_135434_refresh_prototype_v16';
import * as migration_20261126_150755_ux_sommaire_page from './20261126_150755_ux_sommaire_page';
import * as migration_20261126_171549_retrait_mentions from './20261126_171549_retrait_mentions';
import * as migration_20261126_183634_espace_utilisateurs from './20261126_183634_espace_utilisateurs';
import * as migration_20261126_183826_librairie from './20261126_183826_librairie';
import * as migration_20261126_204821_librairie_navigation_textes from './20261126_204821_librairie_navigation_textes';
import * as migration_20261127_100915_integration_lots_2_3 from './20261127_100915_integration_lots_2_3';
import * as migration_20261127_163516_blog from './20261127_163516_blog';
import * as migration_20261130_174000_articles_exemple from './20261130_174000_articles_exemple';
import * as migration_20261130_175815_multilingue from './20261130_175815_multilingue';
import * as migration_20261130_182739_decoupage_pages_longues from './20261130_182739_decoupage_pages_longues';
import * as migration_20261130_183000_articles_exemple_trilingue from './20261130_183000_articles_exemple_trilingue';
import * as migration_20261130_215733_reglages_email from './20261130_215733_reglages_email';
import * as migration_20261201_210000_traductions_en_es from './20261201_210000_traductions_en_es';
import * as migration_20261201_230000_traductions_copies_fr from './20261201_230000_traductions_copies_fr';
import * as migration_20261202_074331_langue_portugais from './20261202_074331_langue_portugais';
import * as migration_20261202_080000_traductions_pt from './20261202_080000_traductions_pt';
import * as migration_20261206_155038_textes_v74_schema from './20261206_155038_textes_v74_schema';
import * as migration_20261206_160000_v13_textes_schema from './20261206_160000_v13_textes_schema';
import * as migration_20261206_235900_textes_v74_donnees from './20261206_235900_textes_v74_donnees';
import * as migration_20261207_200000_textes_v90_donnees from './20261207_200000_textes_v90_donnees';
import * as migration_20261207_212531_extraits_acces_schema from './20261207_212531_extraits_acces_schema';
import * as migration_20261207_235900_extraits_acces_donnees from './20261207_235900_extraits_acces_donnees';
import * as migration_20261210_230000_liens_chariow_et_fronton from './20261210_230000_liens_chariow_et_fronton';
import * as migration_20261211_090000_traductions_v90 from './20261211_090000_traductions_v90';
import * as migration_20261211_120000_produits_chariow from './20261211_120000_produits_chariow';
import * as migration_20261213_090000_alignement_master_donnees from './20261213_090000_alignement_master_donnees';
import * as migration_20261213_090100_traductions_alignement_master from './20261213_090100_traductions_alignement_master';
import * as migration_20261218_100000_v13_ouvrages from './20261218_100000_v13_ouvrages';
import * as migration_20261218_110000_v13_prix from './20261218_110000_v13_prix';
import * as migration_20261218_110100_v13_achat_traductions from './20261218_110100_v13_achat_traductions';
import * as migration_20261218_130000_v13_textes from './20261218_130000_v13_textes';
import * as migration_20261218_130100_traductions_v13_textes from './20261218_130100_traductions_v13_textes';
import * as migration_20261218_110000_v13_laboratoire_schema from './20261218_110000_v13_laboratoire_schema';
import * as migration_20261218_120000_v13_laboratoire from './20261218_120000_v13_laboratoire';
import * as migration_20261218_120100_traductions_v13_laboratoire from './20261218_120100_traductions_v13_laboratoire';

export const migrations = [
  {
    up: migration_20261103_140410_initial.up,
    down: migration_20261103_140410_initial.down,
    name: '20261103_140410_initial',
  },
  {
    up: migration_20261103_160330_listes_et_pages_legales.up,
    down: migration_20261103_160330_listes_et_pages_legales.down,
    name: '20261103_160330_listes_et_pages_legales',
  },
  {
    up: migration_20261116_191017_vente_ouvrages.up,
    down: migration_20261116_191017_vente_ouvrages.down,
    name: '20261116_191017_vente_ouvrages',
  },
  {
    up: migration_20261116_235821_textes_editables.up,
    down: migration_20261116_235821_textes_editables.down,
    name: '20261116_235821_textes_editables',
  },
  {
    up: migration_20261126_135434_refresh_prototype_v16.up,
    down: migration_20261126_135434_refresh_prototype_v16.down,
    name: '20261126_135434_refresh_prototype_v16',
  },
  {
    up: migration_20261126_150755_ux_sommaire_page.up,
    down: migration_20261126_150755_ux_sommaire_page.down,
    name: '20261126_150755_ux_sommaire_page',
  },
  {
    up: migration_20261126_171549_retrait_mentions.up,
    down: migration_20261126_171549_retrait_mentions.down,
    name: '20261126_171549_retrait_mentions',
  },
  {
    up: migration_20261126_183634_espace_utilisateurs.up,
    down: migration_20261126_183634_espace_utilisateurs.down,
    name: '20261126_183634_espace_utilisateurs',
  },
  {
    up: migration_20261126_183826_librairie.up,
    down: migration_20261126_183826_librairie.down,
    name: '20261126_183826_librairie',
  },
  {
    up: migration_20261126_204821_librairie_navigation_textes.up,
    down: migration_20261126_204821_librairie_navigation_textes.down,
    name: '20261126_204821_librairie_navigation_textes',
  },
  {
    up: migration_20261127_100915_integration_lots_2_3.up,
    down: migration_20261127_100915_integration_lots_2_3.down,
    name: '20261127_100915_integration_lots_2_3',
  },
  {
    up: migration_20261127_163516_blog.up,
    down: migration_20261127_163516_blog.down,
    name: '20261127_163516_blog',
  },
  {
    up: migration_20261130_174000_articles_exemple.up,
    down: migration_20261130_174000_articles_exemple.down,
    name: '20261130_174000_articles_exemple',
  },
  {
    up: migration_20261130_175815_multilingue.up,
    down: migration_20261130_175815_multilingue.down,
    name: '20261130_175815_multilingue',
  },
  {
    up: migration_20261130_182739_decoupage_pages_longues.up,
    down: migration_20261130_182739_decoupage_pages_longues.down,
    name: '20261130_182739_decoupage_pages_longues',
  },
  {
    up: migration_20261130_183000_articles_exemple_trilingue.up,
    down: migration_20261130_183000_articles_exemple_trilingue.down,
    name: '20261130_183000_articles_exemple_trilingue',
  },
  {
    up: migration_20261130_215733_reglages_email.up,
    down: migration_20261130_215733_reglages_email.down,
    name: '20261130_215733_reglages_email',
  },
  {
    up: migration_20261201_210000_traductions_en_es.up,
    down: migration_20261201_210000_traductions_en_es.down,
    name: '20261201_210000_traductions_en_es',
  },
  {
    up: migration_20261201_230000_traductions_copies_fr.up,
    down: migration_20261201_230000_traductions_copies_fr.down,
    name: '20261201_230000_traductions_copies_fr',
  },
  {
    up: migration_20261202_074331_langue_portugais.up,
    down: migration_20261202_074331_langue_portugais.down,
    name: '20261202_074331_langue_portugais',
  },
  {
    up: migration_20261202_080000_traductions_pt.up,
    down: migration_20261202_080000_traductions_pt.down,
    name: '20261202_080000_traductions_pt',
  },
  {
    up: migration_20261206_155038_textes_v74_schema.up,
    down: migration_20261206_155038_textes_v74_schema.down,
    name: '20261206_155038_textes_v74_schema',
  },
  {
    up: migration_20261206_160000_v13_textes_schema.up,
    down: migration_20261206_160000_v13_textes_schema.down,
    name: '20261206_160000_v13_textes_schema',
  },
  {
    up: migration_20261206_235900_textes_v74_donnees.up,
    down: migration_20261206_235900_textes_v74_donnees.down,
    name: '20261206_235900_textes_v74_donnees',
  },
  {
    up: migration_20261207_200000_textes_v90_donnees.up,
    down: migration_20261207_200000_textes_v90_donnees.down,
    name: '20261207_200000_textes_v90_donnees',
  },
  {
    up: migration_20261207_212531_extraits_acces_schema.up,
    down: migration_20261207_212531_extraits_acces_schema.down,
    name: '20261207_212531_extraits_acces_schema',
  },
  {
    up: migration_20261207_235900_extraits_acces_donnees.up,
    down: migration_20261207_235900_extraits_acces_donnees.down,
    name: '20261207_235900_extraits_acces_donnees',
  },
  {
    up: migration_20261210_230000_liens_chariow_et_fronton.up,
    down: migration_20261210_230000_liens_chariow_et_fronton.down,
    name: '20261210_230000_liens_chariow_et_fronton',
  },
  {
    up: migration_20261211_090000_traductions_v90.up,
    down: migration_20261211_090000_traductions_v90.down,
    name: '20261211_090000_traductions_v90',
  },
  {
    up: migration_20261211_120000_produits_chariow.up,
    down: migration_20261211_120000_produits_chariow.down,
    name: '20261211_120000_produits_chariow',
  },
  {
    up: migration_20261213_090000_alignement_master_donnees.up,
    down: migration_20261213_090000_alignement_master_donnees.down,
    name: '20261213_090000_alignement_master_donnees',
  },
  {
    up: migration_20261213_090100_traductions_alignement_master.up,
    down: migration_20261213_090100_traductions_alignement_master.down,
    name: '20261213_090100_traductions_alignement_master',
  },
  {
    up: migration_20261218_100000_v13_ouvrages.up,
    down: migration_20261218_100000_v13_ouvrages.down,
    name: '20261218_100000_v13_ouvrages',
  },
  {
    up: migration_20261218_110000_v13_prix.up,
    down: migration_20261218_110000_v13_prix.down,
    name: '20261218_110000_v13_prix',
  },
  {
    up: migration_20261218_110100_v13_achat_traductions.up,
    down: migration_20261218_110100_v13_achat_traductions.down,
    name: '20261218_110100_v13_achat_traductions',
  },
  {
    up: migration_20261218_130000_v13_textes.up,
    down: migration_20261218_130000_v13_textes.down,
    name: '20261218_130000_v13_textes',
  },
  {
    up: migration_20261218_130100_traductions_v13_textes.up,
    down: migration_20261218_130100_traductions_v13_textes.down,
    name: '20261218_130100_traductions_v13_textes',
  },
  {
    up: migration_20261218_110000_v13_laboratoire_schema.up,
    down: migration_20261218_110000_v13_laboratoire_schema.down,
    name: '20261218_110000_v13_laboratoire_schema',
  },
  {
    up: migration_20261218_120000_v13_laboratoire.up,
    down: migration_20261218_120000_v13_laboratoire.down,
    name: '20261218_120000_v13_laboratoire',
  },
  {
    up: migration_20261218_120100_traductions_v13_laboratoire.up,
    down: migration_20261218_120100_traductions_v13_laboratoire.down,
    name: '20261218_120100_traductions_v13_laboratoire',
  },
];

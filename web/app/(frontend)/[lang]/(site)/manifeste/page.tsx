import { BlocProseV16 } from "@/components/v16/bloc-prose-v16";
import { balisage } from "@/lib/texte-balise";
import { getListe, getTextes } from "@/lib/contenu";
import { pageMetadata } from "@/lib/seo";
import { langueDe } from "@/lib/i18n-serveur";

type Props = { params: Promise<{ lang: string }> };

export const revalidate = 3600;

export async function generateMetadata({ params }: Props) {
  const langue = await langueDe(params);
  const t = await getTextes("manifeste", langue);
  return pageMetadata({ title: t["seo.titre"], description: t["seo.description"], path: "/manifeste", langue });
}

/** Manifeste intellectuel — conforme au prototype maître V16. */
export default async function ManifestePage({ params }: Props) {
  const langue = await langueDe(params);
  const [t, avancees] = await Promise.all([
    getTextes("manifeste", langue),
    getListe<{ terme: string; texte: string }>("manifeste.diptyque_avancees", langue),
  ]);
  return (
    <section className="page fade" id="page-manifeste">
      <div className="page-head">
        <div className="wrap">
          <div className="eyebrow">{t["entete.surtitre"]}</div>
          <h1>{t["entete.titre"]}</h1>
          <p>{t["entete.chapo"]}</p>
        </div>
      </div>
      <div className="content">
        <div className="wrap">
          <BlocProseV16 cle="manifeste.introduction" classeSurcharge="lead">
            <p className="lead">La crise contemporaine de la connaissance ne tient pas seulement à l’insuffisance de nos savoirs, mais à une cécité structurelle provoquée par l’européanisation exclusive de la pensée scientifique. En confondant la formalisation technique de ses résultats avec l’origine même de l’intelligibilité, une généalogie historique particulière a pu être érigée en mesure unique de l’universel.</p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["genealogie.titre"]}</h2>
          <BlocProseV16 cle="manifeste.genealogie.corps">
              <p>Une tradition scientifique peut avoir développé des instruments puissants de formalisation, de calcul, de vérification et de transmission. Cette puissance ne lui confère pas pour autant le monopole des conditions qui rendent la connaissance possible. L’histoire de la formalisation d’un savoir ne saurait épuiser l’histoire de sa genèse intellectuelle.</p>
              <p>L’européanisation et l’occidentalisation de la connaissance sont ici interrogées comme des processus historiques et institutionnels par lesquels une généalogie particulière a pu devenir la référence dominante de définition, de classement et de légitimation des savoirs. Le problème n’est pas l’existence d’une contribution européenne à la science ; il réside dans sa transformation en mesure exclusive de l’universel et dans la relégation d’autres matrices intellectuelles au rang de traditions secondaires, pré-scientifiques ou simplement culturelles.</p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["decoloniser.titre"]}</h2>
          <BlocProseV16 cle="manifeste.decoloniser.corps">
              <p>La décolonisation épistémologique ne consiste ni à rejeter les sciences modernes ni à substituer une hégémonie à une autre. Elle consiste à réexaminer les conditions historiques de reconnaissance du savoir, à rouvrir la question de ses généalogies et à restituer aux matrices intellectuelles minorées leur capacité à contribuer à la reconstruction de l’universel. Elle ne dispense aucune proposition de démonstration, de confrontation aux sources ni de critique.</p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["locus.titre"]}</h2>
          <BlocProseV16 cle="manifeste.locus.corps">
              <p>Élaborée depuis Brazzaville, cette recherche assume son lieu d’énonciation. Brazzaville n’est pas une revendication d’autorité géographique : c’est le point depuis lequel l’auteur engage une désadhérence réflexive à l’égard des routines conceptuelles et des mécanismes de légitimation hérités. Le déplacement du locus énonciatif rend possible une interrogation des catégories dominantes sans renoncer à l’exigence d’universalité ni à l’épreuve rationnelle.</p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["relativisme.titre"]}</h2>
          <BlocProseV16 cle="manifeste.relativisme.corps">
              <p>Décoloniser l’universel ne signifie pas renoncer à l’universel. La recherche ne soutient pas que chaque culture posséderait une vérité incommensurable, ni que toutes les constructions intellectuelles se vaudraient. Elle refuse le relativisme qui transforme la pluralité des traditions en fragmentation des vérités. Elle recherche les conditions d’une intelligibilité commune, ouverte à la discussion et à la vérification, sans confondre universalité et monopole historique.</p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["formalisation.titre"]}</h2>
          <BlocProseV16 cle="manifeste.formalisation.intro">
            <p>La connaissance ne naît ni du fait brut ni de la formalisation seule. La genèse doit être restituée dans son mouvement propre :</p>
          </BlocProseV16>
          <div className="equation">{t["formalisation.formule"]}</div>
          <BlocProseV16 cle="manifeste.formalisation.suite">
            <p>La symbolisation n’est pas un ornement tardif : elle constitue un moment propre de la genèse de l’intelligibilité. Elle rend exprimables et comparables les relations reconnues. La formalisation intervient dans cette genèse ; elle ne saurait être confondue avec son origine absolue.</p>
          </BlocProseV16>
          <div className="thesis">{t["formalisation.these"]}</div>
          <p>{t["formalisation.complement"]}</p>

          <h2 className="titre-h3">{t["plans.titre"]}</h2>
          <div className="grid">
            <article className="card">
              <div className="tag">{t["plans.ontologique_tag"]}</div>
              <h3>{t["plans.ontologique_titre"]}</h3>
              <p>{t["plans.ontologique_texte"]}</p>
            </article>
            <article className="card">
              <div className="tag">{t["plans.genese_tag"]}</div>
              <h3>{t["plans.genese_titre"]}</h3>
              <p>{t["plans.genese_texte"]}</p>
            </article>
            <article className="card">
              <div className="tag">{t["plans.reconstruction_tag"]}</div>
              <h3>{t["plans.reconstruction_titre"]}</h3>
              <p>{t["plans.reconstruction_texte"]}</p>
            </article>
          </div>

          <h2 className="titre-h3">{t["maat.titre"]}</h2>
          <BlocProseV16 cle="manifeste.maat.corps">
            <p>Kemet constitue le point de départ intellectuel majeur de cette reconstruction. Maât est retenue comme principe d’intelligibilité au niveau principiel ; Σ en constitue la formalisation structurelle contemporaine. Leur articulation n’est ni une juxtaposition culturelle ni une identité entre une notion ancienne et une formule contemporaine : elle constitue le cœur de la reconstruction théorique.</p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["metamoderne.titre"]}</h2>
          <BlocProseV16 cle="manifeste.metamoderne.intro">
            <p>L’Organon qui en découle vise à réintégrer les connaissances dans le Substratum Commun de leur intelligibilité. La Science Métamoderne ne fusionne pas les disciplines et ne se substitue pas à elles ; elle recherche les relations qui permettent de coordonner leurs résultats sans abolir leurs objets, leurs méthodes ni leurs exigences propres.</p>
          </BlocProseV16>
          <div className="equation">{t["metamoderne.formule"]}</div>
          <BlocProseV16 cle="manifeste.metamoderne.suite">
            <p>
              La mesure structurelle porte sur la cohérence des manifestations relativement à un référentiel
              explicite ; elle ne prétend pas mesurer directement le principe lui-même.
            </p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["examen.titre"]}</h2>
          <div className="band">
            <BlocProseV16 cle="manifeste.examen.corps">
            <p>Les Principes Retrouvés ne demandent pas une adhésion préalable. Ils proposent une reconstruction à examiner, discuter et éprouver.</p>
          </BlocProseV16>
          </div>

          <h2 className="titre-h3">{t["declin.titre"]}</h2>
          <BlocProseV16 cle="manifeste.declin.corps">
            <p>
              Lorsque la spécialisation ne s’accompagne plus d’une reconstruction des relations, la fragmentation peut
              devenir désarticulation, puis perte de l’intelligibilité commune. Les Principes Retrouvés diagnostiquent
              cette dynamique de dégradation organique ou sociale : spécialisation → segmentation → fragmentation →
              désarticulation → désorientation → décomposition, dont les conséquences ultimes peuvent être le chaos —
              Isfet.
            </p>
            <p>
              Ce diagnostic porte sur une dynamique et ses conséquences possibles ; il ne présente pas le chaos comme
              une fatalité déjà accomplie. Il appelle à reconnaître les écarts et à rechercher les conditions de
              correction avant leur consolidation.
            </p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["ellipse.titre"]}</h2>
          <BlocProseV16 cle="manifeste.ellipse.corps">
            <p>
              L’ellipse méthodologique désigne l’effacement des médiations par lesquelles le phénomène est observé, la
              relation reconnue, l’organisation pensée, puis la forme déterminée ou formalisée. Cette genèse est
              ensuite oubliée, comme si la formalisation était le point de départ.
            </p>
            <p>
              Qui détermine les conditions d’intelligibilité à partir desquelles les connaissances sont constituées,
              évaluées et reconnues ? Décoloniser le savoir ne consiste pas seulement à déplacer les lieux de
              production scientifique. Il faut examiner les critères qui font reconnaître certaines connaissances comme
              universelles, tandis que d’autres sont marginalisées.
            </p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["brazzaville.titre"]}</h2>
          <BlocProseV16 cle="manifeste.brazzaville.corps">
            <p>
              Depuis Brazzaville, Les Principes Retrouvés entendent rechercher et formaliser les conditions communes
              d’intelligibilité, sans substituer un monopole à un autre ni réduire les sciences à un langage unique.
              L’universel n’a pas de centre géographique. Il doit se démontrer par la nécessité logique de sa
              structure.
            </p>
            <p>
              La Science Métamoderne se veut une arme épistémologique contre l’occidentalisation du savoir : non
              contre une civilisation ni contre les sciences produites en Occident, mais contre le monopole qui
              érigerait une trajectoire particulière en mesure exclusive de l’universel.
            </p>
          </BlocProseV16>

          <h2 className="titre-h3">{t["proactivite.titre"]}</h2>
          <BlocProseV16 cle="manifeste.proactivite.corps">
            <p>
              Le Tome II examine comment les questions du droit contemporain — clôture procédurale, effectivité
              constitutionnelle, chose jugée, correction et responsabilité juridictionnelle — peuvent être
              reconstruites à partir de la matrice kémitique de Maât. Il développe des catégories propres : Fiction de
              clôture, Syllogisme Dégradé, Syllogisme Réel, chose jugée structurelle et Impérium de la rectification.
            </p>
            <p>
              La nécessité de répondre à une anomalie ne crée jamais, à elle seule, une compétence juridictionnelle.
              La proactivité judiciaire demeure encadrée par le droit applicable, le contradictoire, la motivation, la
              proportionnalité et la non-substitution.
            </p>
          </BlocProseV16>
        </div>
      </div>
      <div className="major-section">
        <h2>{t["universel.titre"]}</h2>
        <BlocProseV16 cle="manifeste.universel.corps">
          <p>
            L’histoire dominante des sciences a souvent présenté une expérience historique particulière comme la norme
            de l’organisation universelle du savoir. Les Principes Retrouvés proposent de réexaminer cette généalogie :
            non pour inverser une hiérarchie et installer une autre exclusivité, mais pour rouvrir les conditions de
            formulation et de démonstration de l’universel.
          </p>
          <p>
            Brazzaville est le lieu depuis lequel cette reconstruction est énoncée et travaillée. Cet ancrage africain
            affirme la possibilité d’une production théorique autonome, sans faire de la géographie un critère de
            vérité. L’universel n’a pas de centre géographique ; il se démontre par la nécessité logique de sa
            structure.
          </p>
          <p>
            La matrice kémitique de Maât est mobilisée à partir de matériaux historiques, lexicaux et institutionnels
            contextualisés. Les catégories contemporaines sont reconstruites avec prudence : elles ne sont pas
            projetées rétrospectivement sur les institutions anciennes.
          </p>
        </BlocProseV16>
      </div>
      <div className="major-section manifeste-diptyque">
        <h2>{t["diptyque.titre"]}</h2>
        <p>{t["diptyque.intro"]}</p>
        <div className="thesis">{t["diptyque.these"]}</div>
        <p>{t["diptyque.these_suite"]}</p>
        <p className="lead">{t["diptyque.reconnaissance"]}</p>
        <p>{t["diptyque.reconnaissance_suite"]}</p>
        <h3>{t["diptyque.tomes_titre"]}</h3>
        <div className="grid">
          <article className="card">
            <div className="tag">{t["diptyque.tome1_tag"]}</div>
            <h3>
              <em>{t["diptyque.tome1_titre"]}</em>
            </h3>
            <p>{t["diptyque.tome1_texte"]}</p>
          </article>
          <article className="card">
            <div className="tag">{t["diptyque.tome2_tag"]}</div>
            <h3>
              <em>{t["diptyque.tome2_titre"]}</em>
            </h3>
            <p>{t["diptyque.tome2_texte"]}</p>
          </article>
        </div>
        <h3>{t["diptyque.avancees_titre"]}</h3>
        <p>{t["diptyque.avancees_intro"]}</p>
        <ol>
          {avancees.map((a, i) => (
            <li key={i}>
              <strong>{a.terme}</strong> : {a.texte}
            </li>
          ))}
        </ol>
        <p>{t["diptyque.avancees_conclusion"]}</p>
        <h3>{t["diptyque.architecture_titre"]}</h3>
        <p>{t["diptyque.architecture_texte"]}</p>
        <p>{balisage(t["diptyque.articles"])}</p>
        <div className="band">
          <strong>{t["diptyque.bande"]}</strong>
        </div>
      </div>
    </section>
  );
}

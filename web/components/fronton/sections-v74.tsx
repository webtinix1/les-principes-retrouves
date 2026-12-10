import Link from "@/components/lien";
import { FASCICULE_01_PDF } from "@/lib/fascicule";
import "./fronton-v74.css";

/**
 * Sections éditoriales du Fronton : vitrine « Retrouver les principes » avec le
 * diptyque fondateur, puis la campagne (Manifeste → Transmission).
 *
 * Texte en français, en JSX : les autres langues affichent le français pour
 * l’instant. Les renvois vers les pages déclin, Kongo–Kemet et seuil Maât–Σ sont en place ;
 * le Fascicule 01 est proposé en PDF dans la section qui clôt le Fronton
 * (`FasciculeFronton`).
 */
export function VitrineFronton() {
  return (
    <div aria-label="Présentation du portail Les Principes Retrouvés" className="fronton-bottom ui-v17-vitrine">
    <div className="ui-v17-vitrine-container">
    <div className="ui-v17-vitrine-copy">
    <div className="ui-v17-vitrine-eyebrow">Portail de recherche — Maât · Σ · Méthode M</div>
    <h2 className="ui-v17-vitrine-title">Retrouver les principes.<br />Reconstruire l’intelligibilité.</h2>
    <p className="ui-v17-vitrine-lead">
            Depuis Brazzaville, au cœur de l’espace historique Kongo, fort d’une profondeur humaine, culturelle et civilisationnelle plurimillénaire, Les Principes Retrouvés ouvrent un chantier de reconstruction de l’intelligibilité : retrouver les principes, restituer les médiations et reconstruire les articulations qui rendent les savoirs intelligibles.
          </p>
    <div className="ui-v17-vitrine-actions">
    <Link className="ui-v17-btn-primary" href="/ouvrage">Découvrir les ouvrages</Link>
    <Link className="ui-v17-btn-secondary" href="/concepts">Explorer les concepts</Link>
    </div>
    <div className="ui-v17-vitrine-signature">Gaudéric MAMBOU — Juriste, Chercheur indépendant en épistémologie juridique</div>
    </div>
    <aside aria-label="Le diptyque fondateur" className="ui-v17-vitrine-panel">
    <span className="ui-v17-panel-kicker">Le diptyque fondateur</span>
    <h3>Une recherche, deux champs d’élaboration</h3>
    <p>Le Tome I fonde la théorie de l’intelligibilité ; le Tome II en éprouve la portée dans le champ du droit constitutionnel.</p>
    <div className="ui-v17-panel-divider"></div>
    <div className="ui-v17-volume">
    <span className="ui-v17-volume-number">TOME I</span>
    <strong>Maât — Théorie de l’intelligibilité</strong>
    <small>Fondation théorique</small>
    </div>
    <div className="ui-v17-volume">
    <span className="ui-v17-volume-number">TOME II</span>
    <strong>La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel</strong>
    <small>Épreuve dans le champ du droit constitutionnel</small>
    </div>
    <Link className="ui-v17-panel-link" href="/institution">Découvrir l’École de pensée</Link>
    </aside>
    </div>
    </div>
  );
}

export function CampagneFronton() {
  return (
    <div className="campaign-wrap">
    <div className="campaign-signature">
    <p><strong>Gaudéric MAMBOU</strong><br />Juriste, Chercheur indépendant en épistémologie juridique</p>
    <p>Brazzaville — Décembre 2026</p>
    <p><strong>BRAZZAVILLE — NOUVELLE THÈBES, CITÉ DU SAVOIR</strong></p>
    </div>
    <div className="campaign-intro"><div className="sequence-kicker"><span className="sequence-number">01</span> Le Manifeste — L’interpellation</div><h2>L’HOMME NOIR N’A PAS VOCATION À RECEVOIR SEULEMENT LE SAVOIR. IL A VOCATION À EN RECONSTRUIRE LES PRINCIPES.</h2><p className="v64-fronton-paragraph v64-paragraph-1">Reconstruire les principes, c’est retrouver les fondements à partir desquels toute discipline scientifique pense son objet, établit ses relations et construit ses connaissances.</p><p className="v64-fronton-paragraph v64-paragraph-2">Cette remontée des faits aux lois, et des lois jusqu’aux principes premiers à partir desquels le réel et le droit redeviennent intelligibles, avait déjà été conceptualisée et prise en charge dans la pratique depuis Kemet, Terre de l’Homme Noir, à travers la matrice de Maât, avant d’être obscurcie par les ruptures de l’histoire et le filtrage des paradigmes dominants.</p><p className="v64-fronton-paragraph v64-paragraph-3">Depuis Brazzaville, au cœur de l’espace historique Kongo, inscrit dans une profondeur plurimillénaire, Les Principes Retrouvés rouvrent ce chantier de portée universelle, qui ne consiste aucunement à accumuler des connaissances supplémentaires, mais à retrouver les principes, restituer les médiations et reconstruire les articulations qui rendent l’unité du savoir intelligible.</p></div><section className="campaign-sequence v63-restored-panel" id="v63-principles-panel"><h2 className="v63-science-line">La science ne commence ni par l’Occident, ni par la formalisation.</h2><section aria-labelledby="v31-principiel-title" className="v31-plan v31-plan-principiel">
    <p className="v31-plan-kicker">I — PLAN PRINCIPIEL : MAÂT–Σ</p>
    <h3 id="v31-principiel-title">Les deux principes fondamentaux de l’intelligibilité</h3>
    <div className="v31-fundamental-principles">
    <article className="v31-fundamental-principle">
    <h4>1. Principe de généralisation ou d’unité structurelle</h4>
    <p>« Toutes les échelles du réel obéissent à une même loi organique. Le dehors et le dedans, l’infiniment petit et l’infiniment grand, sont homologues par structure. »</p>
    </article>
    <article className="v31-fundamental-principle">
    <h4>2. Principe de polarité complémentaire ou dualité</h4>
    <p>« Toute réalité intelligible comporte deux pôles corrélatifs (interne/externe, endogène/exogène, principe/fait), dont la saisie conjointe est nécessaire à la compréhension. »</p>
    </article>
    </div>
    <p aria-label="Proposition d’accompagnement des deux principes fondamentaux" className="v31-recognition-principle recognition-aphorism after-fundamental-principles">Toute connaissance est une reconnaissance.</p>
    </section><nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/seuil">Approfondir Maât–Σ</Link><Link href="/concepts">Voir les concepts</Link></nav></section><section className="campaign-sequence" id="sequence-06">
    <div className="sequence-kicker"><span className="sequence-number">03</span> Le principe méthodologique</div>
    <h2>LA MÉTHODE M — LE PRINCIPE DE NON-PERTE</h2>
    <p className="sequence-subtitle">Aucun principe n’est jamais perdu.</p>
    <p>La dispersion ne vaut pas annihilation. L’inaccessibilité ne vaut pas inexistence. L’obscuration ne vaut pas destruction.</p>
    <p>La Méthode M engage une remontée reconstructive : rechercher les principes, distinguer leurs manifestations, reconstruire leurs articulations et préserver ce qui peut être retrouvé.</p>
    <p>La Non-Perte est une orientation principielle et méthodologique, non la promesse d’une récupération automatique de toute donnée ou de toute trace.</p>
    <div className="campaign-actions"><Link className="btn" href="/concepts">Explorer la méthode et les concepts</Link></div>
    <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/note-epistemologique">Développer la Méthode M</Link><Link href="/concepts">Explorer les concepts</Link></nav></section><section className="campaign-sequence v62-sequence" id="v62-maat-functional-sequence"><div className="sequence-kicker"><span className="sequence-number">04</span> Le déploiement fonctionnel</div><h2>LA CHAÎNE FONCTIONNELLE DE MAÂT ET SA DYNAMIQUE OPPOSÉE : ISFET</h2><p className="sequence-subtitle">De la dégradation de l’ordre à sa restauration.</p><p>La matrice distingue deux dynamiques complémentaires : le processus de dégradation de l’ordre et la chaîne fonctionnelle de sa restauration. Isfet désigne ici le terme de la dynamique de désordre ; il constitue le vis-à-vis de Maât dans cette présentation.</p><div className="grid maat-functional-pair">
    <article className="card"><div className="tag">DYNAMIQUE DE DÉGRADATION — ISFET</div><h4>De l’atteinte à la désorganisation</h4><div className="equation">Injustice → Incorrection → Dysfonctionnement → Désordre → Isfet</div><p>Cette séquence décrit l’enchaînement par lequel l’atteinte à l’ordre se prolonge en défaut de correction, puis en dysfonctionnement et en désordre.</p></article>
    <article className="card"><div className="tag">CHAÎNE FONCTIONNELLE — MAÂT</div><h4>De la mise en œuvre à la restauration</h4><div className="equation">Maât → Ir Maât → Oupet → Serekh → Restauration de l’ordre</div><ul><li><strong>Maât :</strong> principe constitutif de l’ordre juste, de la vérité, de la rectitude et de la cohérence.</li><li><strong>Ir Maât :</strong> mise en pratique du principe.</li><li><strong>Oupet :</strong> mission ou charge fonctionnelle à laquelle se rattache une responsabilité.</li><li><strong>Serekh :</strong> fonction de prise en charge du tort et de redressement en vue de restaurer l’ordre atteint.</li></ul></article>
    </div><nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/seuil">Lire le développement sur Maât</Link></nav></section><section className="campaign-sequence v63-restored-panel" id="v63-crgi-panel"><section aria-labelledby="v31-crgi-title" className="v31-plan v31-plan-genetique">
    <p className="v31-plan-kicker">II — PLAN GÉNÉTIQUE</p>
    <h3 className="v25-fronton-chain-title" id="v31-crgi-title">La Chaîne Reconstructive de la Genèse de l’Intelligibilité</h3>
    <p className="v31-plan-subtitle">Cycle de Reconstitution Génétique de l’Intelligibilité (CRGI)</p>
    <ol className="v31-crgi-steps">
    <li>Phénomène</li>
    <li>Saisie de la relation</li>
    <li>Interprétation</li>
    <li>Détermination</li>
    <li>Symbolisation</li>
    <li>Formalisation</li>
    </ol>
    <p className="v31-principle">La formalisation n’est pas l’origine de l’intelligibilité. Elle intervient dans cette chaîne après la symbolisation, science de l’unité, longtemps ignorée ou marginalisée dans certains cadres dominants de la pensée occidentale.</p>
    </section><nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/note-epistemologique">Lire la genèse et ses opérations</Link><Link href="/concepts">Explorer la CRGI</Link></nav></section><section className="campaign-sequence" id="sequence-02">
    <div className="sequence-kicker"><span className="sequence-number">05</span> Le diagnostic</div>
    <h2>LE DÉCLIN ANNONCÉ DE L’OCCIDENT</h2>
    <p className="sequence-subtitle">Quand la différenciation cesse de reconstruire l’unité.</p>
    <p>Le déclin ne commence pas nécessairement par le manque de moyens. Il commence également, comme c’est le cas présent, lorsque la différenciation cesse de reconstruire l’unité.</p>
    <p>Les systèmes contemporains, qui avaient gagné en complexité opératoire, ont perdu en intelligibilité structurelle. La différenciation s’est alors prolongée en segmentation, favorisant la fragmentation, compromettant les articulations et conduisant à une perte progressive de l’intelligibilité commune, jusqu’à la désorientation et à une dégradation organique devenue irrémédiable.</p>
    <p>L’inertie et l’involution constituent dès lors des dynamiques associées à ce processus.</p>
    <p>D’où l’inexorabilité de la relève civilisationnelle.</p>
    <p>Le passage du témoin ne relève donc plus d’une simple interrogation prospective : il marque l’ouverture d’un nouveau cycle civilisationnel et pose la question de la matrice appelée à porter la reconstruction de l’unité.</p>
    <div className="campaign-actions"><Link className="btn" href="/declin">Lire l’article : Le Déclin annoncé de l’Occident</Link></div>
    <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/declin">Lire l’article intégral : Le Déclin annoncé de l’Occident</Link></nav></section><section className="campaign-sequence" id="sequence-04">
    <div className="sequence-kicker"><span className="sequence-number">06</span> La réponse principielle</div>
    <h2>MAÂT — LA RECONSTRUCTION DES PRINCIPES</h2>
    <p className="sequence-subtitle">Retrouver le principe d’intelligibilité derrière la diversité des manifestations.</p>
    <p>Maât est mobilisée comme principe d’intelligibilité et de reconstruction. Elle fournit le point d’appui à partir duquel la pensée peut rechercher la rectitude des relations, la cohérence des articulations et les conditions qui rendent un ensemble intelligible.</p>
    <p>Il ne s’agit ni de réduire Maât à une référence décorative, ni de projeter rétrospectivement sur les sources anciennes les catégories contemporaines de l’épistémologie. Le travail consiste à reconstruire avec prudence la portée principielle de cet héritage.</p>
    <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/seuil">Approfondir le fondement principiel</Link></nav></section><section className="campaign-sequence" id="sequence-05">
    <div className="sequence-kicker"><span className="sequence-number">07</span> La matrice</div>
    <h2>Σ — FORMALISER L’ARCHITECTURE DE L’INTELLIGIBILITÉ</h2>
    <p className="sequence-subtitle">Une unité structurelle qui intègre les différences sans les abolir.</p>
    <p>Σ formalise l’architecture structurelle de l’intelligibilité. La matrice Maât–Σ constitue le centre doctrinal des Principes Retrouvés : elle permet de penser ensemble l’unité structurelle, la différenciation (π₁) et la corrélation (π₂).</p>
    <p>La différenciation rend les déterminations discernables ; la corrélation reconstruit les rapports qui les articulent. Lorsque la différenciation n’est plus corrélée, elle peut conduire à la parcellisation, à l’émiettement ou au morcellement.</p>
    <p>La Pyramide Maât–Σ demeure le visuel doctrinal de référence. Sa structure n’est ni remplacée ni redessinée.</p>
    <div className="campaign-actions"><a className="btn" href="/v16/pyramide-maat-sigma.webp" target="_blank" rel="noopener">Voir la Pyramide Maât–Σ</a><Link className="btn secondary" href="/concepts">Explorer les concepts</Link></div>
    <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/note-epistemologique">Consulter la formalisation de Σ</Link><Link href="/concepts">Explorer les concepts</Link></nav></section><section className="campaign-sequence" id="sequence-07">
    <div className="sequence-kicker"><span className="sequence-number">08</span> L’ouverture</div>
    <h2>LA SCIENCE MÉTAMODERNE</h2>
    <p className="sequence-subtitle">Reconstruire les conditions communes d’intelligibilité sans confondre les savoirs.</p>
    <p>La Science Métamoderne désigne un chantier de reconstruction de l’intelligibilité : retrouver les principes, les relations, les médiations et les opérations qui rendent les connaissances intelligibles et articulables.</p>
    <p>Elle ne se réduit ni à la juxtaposition des disciplines ni à leur fusion. Les sciences conservent leurs objets, leurs méthodes et leurs exigences propres ; la recherche porte sur les conditions structurelles permettant de rapporter leurs résultats à une intelligibilité commune.</p>
    <p>L’Organon en constitue l’armature de travail : il organise le programme de recherche et de reconstruction, qui reste à expliciter, à éprouver et à approfondir.</p>
    <div className="v25-fronton-science v31-three-plans">
    <p className="v25-fronton-thesis">La science ne commence ni par l’Occident, ni par la formalisation.</p>
    <aside aria-label="Chantier Kemet-Kongo" className="v33-kemet-kongo-bridge">
    <p className="v33-kemet-kongo-label">CHANTIER CIVILISATIONNEL</p>
    <h3>KEMET-KONGO</h3>
    <p>Reconstruction des articulations civilisationnelles entre l’espace historique Kongo et les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie.</p>
    <p className="v34-cite-extension">La Cité du Savoir ou la Nouvelle Thèbes en prolongent l’horizon de construction.</p>
    </aside>
    <aside aria-label="Rupture métrologique" className="v65-metrology-break"><p className="v65-break-kicker">LA RUPTURE ÉPISTÉMOLOGIQUE</p><h3>L’ACTE DE DÉCÈS DU MONOPOLE DE LA MESURE INSTRUMENTALE</h3><p>Une grandeur n’est pas nécessairement une quantité. La mesure instrumentale ne peut prétendre détenir, à elle seule, le monopole de la détermination du mesurable.</p><p className="v65-break-clarification">Cette rupture ne signifie pas l’abolition des sciences expérimentales ; elle met en cause le monopole épistémique de la mesure instrumentale.</p></aside>
    <section aria-labelledby="v31-reconstruction-title" className="v31-plan v31-plan-reconstructif">
    <p className="v31-plan-kicker">III — PLAN RECONSTRUCTIF ET MÉTAMODERNE</p>
    <h3 id="v31-reconstruction-title">Examen et reconstruction du savoir</h3>
    <p className="v31-plan-description">Le Référentiel d’Intelligibilité (R) constitue la projection opératoire de l’Architecture Préalable d’Intelligibilité dans l’exercice de la recherche. Il oriente l’examen du savoir disponible (K) ; leur confrontation fait apparaître l’écart structurel Δ(R,K), que la Méthode M travaille dans la reconstruction vers K′.</p>
    <div className="v31-operational-formula">A → R → K → Δ(R,K) → M → K′</div>
    <p className="v31-plan-subtitle">Mouvement reconstructif : K → M → K′ → Σ</p>
    </section><p className="v25-fronton-chain">Manifestation → Référentiel → Mesure de cohérence → Structure génératrice</p>
    <p className="v25-fronton-question">Qui fixe les frontières du mesurable ?</p>
    </div><nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/note-epistemologique">Lire la Note épistémologique</Link><Link href="/kongo-kemet">Examiner le chantier Kongo–Kemet</Link></nav></section><section className="campaign-sequence" id="sequence-08">
    <div className="sequence-kicker"><span className="sequence-number">09</span> Le diptyque</div>
    <h2>LES OUVRAGES FONDATEURS</h2>
    <p className="sequence-subtitle">Un diptyque : fonder théoriquement, puis éprouver juridiquement.</p>
    <div className="diptych-grid">
    <article className="diptych-card diptych-foundation">
    <div className="tag">TOME I — FONDATION ÉPISTÉMOLOGIQUE</div>
    <h3>Les Principes Retrouvés — Maât : théorie de l’intelligibilité</h3>
    <p>Le Tome I établit le socle théorique : Maât comme principe d’intelligibilité, la formalisation Σ, l’architecture préalable, la genèse de la connaissance et les conditions d’une reconstruction structurelle.</p>
    <p className="diptych-role">Il fonde la matrice principielle et l’architecture de l’intelligibilité.</p>
    <div className="campaign-actions"><Link className="btn" href="/ouvrage/tome-i">Découvrir le Tome I</Link></div>
    </article>
    <article className="diptych-card diptych-application">
    <div className="tag">TOME II — ÉPREUVE JURIDIQUE</div>
    <h3>La saisine d’office, l’autosaisine et l’action positive du juge constitutionnel</h3>
    <p>Le Tome II confronte la capacité reconstructive des principes au champ du droit constitutionnel, à partir d’expériences juridictionnelles et d’une théorie de la proactivité judiciaire encadrée.</p>
    <p className="diptych-role">Il met à l’épreuve la portée de la fondation dans un domaine juridique déterminé.</p>
    <div className="campaign-actions"><Link className="btn secondary" href="/ouvrage/tome-ii">Découvrir le Tome II</Link></div>
    </article>
    </div>
    <p>Le Tome I constitue le fondement théorique ; le Tome II en éprouve la portée dans le champ juridique. Leur ordre de présentation rend visible cette relation sans confondre leurs objets respectifs.</p>
    </section><section className="campaign-sequence" id="sequence-09">
    <div className="sequence-kicker"><span className="sequence-number">10</span> Le locus Kongo</div>
    <p className="kongo-hook"><strong>LE XIVe SIÈCLE DATE UN ROYAUME. IL NE DATE PAS LA NAISSANCE DE L’ESPACE KONGO.</strong></p><p>La formation politique du Royaume du Kongo, généralement située autour du XIVe siècle de notre ère, ne marque pas le commencement de l’histoire humaine et matérielle de cet espace.</p><h2>KONGO–KEMET : UN CHANTIER DE RECONSTRUCTION CIVILISATIONNELLE</h2>
    <p>Depuis l’espace historique Kongo, fort d’une profondeur humaine, culturelle et civilisationnelle plurimillénaire, un programme de recherche entreprend de reconstruire les articulations civilisationnelles reliant les foyers kémitiques de Thèbes, de Memphis et d’Alexandrie aux matrices historiques et culturelles de l’espace Kongo.</p>
    <p>Ce chantier porte sur les structures, les invariants, les traces, les chronologies et les trajectoires qui permettent de restituer les continuités et les articulations d’un ensemble civilisationnel dont l’intelligibilité a été fragmentée.</p>
    <p>La constitution des corpus et la confrontation des données donnent à cette reconstruction son assise documentaire et sa portée scientifique.</p>
    <p>Depuis les profondeurs civilisationnelles de l’espace Kongo — Construire. Éprouver. Transmettre.</p>
    <div className="campaign-actions"><Link className="btn" href="/kongo-kemet">Explorer le programme Kongo–Kemet</Link></div>
    <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/kongo-kemet">Consulter le programme historique et comparatif</Link></nav></section><section className="campaign-sequence" id="sequence-10">
    <div className="sequence-kicker"><span className="sequence-number">11</span> La transmission</div>
    <h2>TRANSMETTRE LA CAPACITÉ DE RECONSTRUIRE</h2>
    <p>La transmission ne consiste pas uniquement à transmettre des livres, des résultats ou des formules. Elle consiste à transmettre la capacité de remonter aux principes, de reconstruire les médiations, de mettre les hypothèses à l’épreuve et de produire une intelligibilité nouvelle.</p>
    <p>Cette ambition s’inscrit dans une chaîne de déploiement institutionnel et intellectuel clairement ordonnée :</p>
    <div aria-label="Chaîne institutionnelle" className="institutional-chain"><span>ORGANON</span><b>→</b><span>L’ÉCOLE DE PENSÉE DE BRAZZAVILLE</span><b>→</b><span>CITÉ DU SAVOIR — NOUVELLE THÈBES</span></div>
    <p>L’École de pensée de Brazzaville constitue le lieu de structuration et de transmission de cette démarche. La Cité du Savoir et la Nouvelle Thèbes en prolongent l’horizon de construction.</p>
    <p>Les Principes Retrouvés ouvrent un chantier auquel sont appelés lecteurs, chercheurs, juristes, historiens, praticiens et interlocuteurs.</p>
    <p className="sequence-subtitle">CONSTRUIRE. ÉPROUVER. TRANSMETTRE.</p>
    <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/transmission">Découvrir le programme de transmission</Link></nav></section></div>
  );
}

/**
 * Publication autonome — Fascicule 01 : encart placé sous la campagne du
 * Fronton. Le PDF est celui de l’édition publique, servi tel quel.
 */
export function FasciculeFronton() {
  return (
    <section aria-label="Publication autonome — Fascicule 01" className="fronton-fascicule-feature content" id="fascicule-01-fronton">
      <div className="wrap">
        <div className="fascicule-feature-card">
          <div className="fascicule-feature-copy">
            <div className="kicker">PUBLICATION À DÉCOUVRIR · FASCICULE 01</div>
            <h2>Kongo – Thèbes – Memphis – Alexandrie</h2>
            <p className="fascicule-subtitle">Synthèse des cinq fiches comparatives</p>
            <p>Première synthèse documentaire du programme de reconstruction civilisationnelle Kongo–Kemet. Cette édition rassemble les acquis des cinq fiches comparatives, expose les invariants fonctionnels étudiés et distingue les faits établis, les reconstructions, les convergences et les relations historiques particulières à approfondir.</p>
            <p className="fascicule-meta">Fascicule de recherche · Édition consolidée · Brazzaville — décembre 2026</p>
            <a className="btn fascicule-download" href={FASCICULE_01_PDF} rel="noopener" target="_blank">Consulter le Fascicule 01 (PDF — 16 pages)</a>
          </div>
          <div aria-label="Fascicule de recherche numéro 01" className="fascicule-feature-mark">
            <span>LES PRINCIPES RETROUVÉS</span>
            <strong>FASCICULE<br />01</strong>
            <small>KONGO — KEMET</small>
          </div>
        </div>
      </div>
      <nav aria-label="Développements intérieurs correspondants" className="v73-deep-links"><Link href="/transmission#fascicule-01-transmission">Retrouver le fascicule dans Transmission</Link></nav>
    </section>
  );
}

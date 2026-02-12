// ============================================================
// Structured thesis content for all sections
// Each section has both general and expert versions
// ============================================================

export interface SectionContent {
  general: string;
  expert: string;
}

export const heroContent = {
  title: "The FBXO45 Molecular Switch",
  subtitle: "How a Single Protein Decides Whether Breast Cancer Drugs Work — or Fail",
  author: "Dr. Rangarirai Makuku",
  institution: "Wright State University, 2025",
  department: "Department of Biochemistry and Molecular Biology",
  contact: "rangarirai.makuku@gmail.com",
  technicalSupport: "Ernest Moyo",
  thesisTitle:
    "Investigating the Regulatory Role of FBXO45 in Estrogen Receptor Alpha (ERα) Protein Stability and Fulvestrant-Mediated Degradation in Breast Cancer",
};

export const whyItMattersContent: SectionContent = {
  general: `Every year, 2.3 million people worldwide are diagnosed with breast cancer. About 75% of these cancers grow because of a protein called the estrogen receptor (ERα) — it acts like a switch that tells cancer cells to multiply when estrogen is present.

Doctors treat these cancers with drugs that target ERα. One powerful drug, fulvestrant, works by completely destroying the ERα protein. But here's the problem: many cancers eventually stop responding to treatment. They develop mutations — tiny changes in the ERα protein that make it permanently "on," even without estrogen.

This research discovered something remarkable about a protein called FBXO45. In normal breast cancer cells, FBXO45 helps destroy ERα — it's like a demolition worker clearing away the protein. But in mutant cancer cells, FBXO45 does the exact opposite: it protects ERα from being destroyed.

This "molecular switch" behavior means that the same protein could be either a friend or foe, depending on the type of cancer. Understanding this switch could lead to precision therapies that treat each patient differently based on their tumor's specific mutations.`,

  expert: `Estrogen Receptor Alpha (ERα/ESR1) is the principal driver of luminal breast cancer, expressed in approximately 75% of all breast malignancies. Endocrine therapies targeting ER signaling — including SERMs, aromatase inhibitors, and SERDs — constitute the frontline treatment strategy. Fulvestrant, a pure SERD, uniquely induces ERα protein degradation via the ubiquitin-proteasome system (UPS), distinguishing it from other endocrine agents.

Acquired endocrine resistance represents a critical clinical challenge. Gain-of-function mutations in ESR1 — particularly Y537S and D538G in the ligand-binding domain — confer ligand-independent constitutive activity and reduced drug sensitivity. These mutations occur in approximately 20-40% of metastatic ER+ breast cancers progressing on aromatase inhibitor therapy.

This study identifies FBXO45, an F-box protein that forms an atypical E3 ubiquitin ligase complex with Skp1 and PAM/MYCBP2, as a novel regulator of ERα protein stability. We demonstrate that FBXO45 facilitates basal ERα turnover and is required for efficient fulvestrant-mediated degradation in wild-type ERα cells. Strikingly, FBXO45 exhibits an opposing, stabilizing role in ESR1 mutant cells — its depletion accelerates mutant ERα degradation by up to 8.7-fold (Y537S). This dual functionality positions FBXO45 as a context-dependent molecular switch with significant therapeutic implications for precision endocrine therapy.`,
};

export const backgroundContent = {
  eraSignaling: {
    general:
      "ERα is like a lock that estrogen opens. When the key (estrogen) fits into the lock (ERα), it activates genes that tell cells to grow. In breast cancer, this growth signal runs unchecked, driving tumor progression.",
    expert:
      "ERα is a ligand-activated nuclear transcription factor belonging to the nuclear receptor superfamily. Upon E2 binding, ERα undergoes conformational changes facilitating dimerization, nuclear translocation, and binding to estrogen response elements (EREs) in target gene promoters. Coactivator recruitment to AF-1 and AF-2 domains drives transcription of proliferative and survival genes.",
  },
  ups: {
    general:
      "Cells have a recycling system called the ubiquitin-proteasome system (UPS). It works like a trash disposal: proteins get tagged with tiny \"dispose\" labels (ubiquitin), and then a molecular shredder (the proteasome) breaks them down. FBXO45 is one of the workers that attaches these tags.",
    expert:
      "The UPS mediates selective proteolysis through sequential E1-E2-E3 enzymatic cascades. E3 ubiquitin ligases confer substrate specificity. SCF (Skp1-Cullin1-F-box) complexes represent the largest family of E3 ligases, with F-box proteins serving as substrate recognition subunits. FBXO45 is unusual in forming an atypical complex with Skp1 and PAM/MYCBP2 rather than the canonical SCF scaffold.",
  },
  therapies: {
    general:
      "Scientists have developed several types of anti-estrogen drugs: some block ERα (like putting gum in a lock), some cut off estrogen supply (aromatase inhibitors), and some destroy ERα entirely (like fulvestrant). Newer approaches include PROTACs that hijack the cell's recycling system to target ERα for destruction.",
    expert:
      "Endocrine therapies are classified by mechanism: SERMs (tamoxifen — competitive antagonism with tissue-selective agonism), AIs (letrozole, anastrozole — systemic estrogen depletion), SERDs (fulvestrant — receptor degradation via UPS), PROTACs (bifunctional degraders recruiting E3 ligases), CERANs (complete antagonism without agonist activity), and SERCAs (covalent modification of C530). Fulvestrant's unique degradation mechanism made it the ideal context to study FBXO45's role.",
  },
  mutations: {
    general:
      "Sometimes, cancer cells develop tiny changes (mutations) in the ERα gene. Two common mutations — called Y537S and D538G — lock ERα in an \"always on\" position, so the cancer keeps growing even without estrogen and even when anti-estrogen drugs are given.",
    expert:
      "ESR1 LBD mutations Y537S and D538G are enriched in metastatic ER+ breast cancer following AI therapy (20-40% prevalence). These mutations stabilize helix 12 in the agonist conformation, enabling ligand-independent AF-2 activation and coactivator recruitment. Y537S exhibits the strongest constitutive activity and greatest resistance to SERDs; D538G shows moderate resistance. Both mutations alter the thermodynamic landscape of ligand binding and receptor degradation.",
  },
};

export const hypothesisContent = {
  mainHypothesis:
    "FBXO45 facilitates fulvestrant-mediated ERα degradation and plays a critical role in regulating ERα protein stability in breast cancer cells.",
  aims: [
    {
      number: 1,
      title: "Does FBXO45 regulate ERα protein stability?",
      description:
        "Determine whether FBXO45 knockdown and overexpression alter ERα protein levels, and characterize FBXO45's involvement in fulvestrant-induced degradation.",
      general:
        "First, we asked: does removing or adding FBXO45 change how much ERα protein is in the cell? And does FBXO45 help the drug fulvestrant do its job?",
      expert:
        "Aim 1: Characterize FBXO45 as a regulator of ERα protein stability through loss-of-function (shRNA/CRISPR) and gain-of-function (ectopic expression) approaches. Assess FBXO45 requirement for fulvestrant-mediated ERα degradation via CHX chase and time-course analyses in WT and ESR1 mutant cells.",
    },
    {
      number: 2,
      title: "What are the cellular consequences?",
      description:
        "Evaluate the functional impact of FBXO45 modulation on cell proliferation and fulvestrant sensitivity.",
      general:
        "Second, we asked: what happens to cancer cell growth when we change FBXO45 levels? Does it affect how well the drug works?",
      expert:
        "Aim 2: Determine the functional consequences of FBXO45 modulation on ER+ breast cancer cell proliferation (MTT assays) and fulvestrant dose-response (IC₅₀ determination) in both WT-ERα and ESR1 mutant contexts.",
    },
  ],
};

export const methodsContent = {
  cellLines: {
    title: "Cell Lines",
    general: "We used two types of breast cancer cells grown in the lab: T47D and MCF7. We also engineered cells with specific ERα mutations (Y537S and D538G) to mimic drug-resistant tumors.",
    expert: "ER+ breast cancer cell lines T47D and MCF7 (ATCC) cultured in RPMI-1640/DMEM with 10% FBS. ESR1 mutant lines generated via stable expression of Y537S and D538G constructs in MCF7 background. All lines authenticated by STR profiling.",
  },
  geneticTools: {
    title: "Genetic Tools",
    general: "We used two methods to remove FBXO45: shRNA (temporarily silences the gene) and CRISPR (permanently deletes it). We also added extra FBXO45 to cells using an overexpression plasmid.",
    expert: "FBXO45 loss-of-function: lentiviral shRNA (shFBXO45 vs shCTRL) and CRISPR-Cas9 knockout (sgFBXO45 vs sgCTRL) with puromycin selection. Gain-of-function: transient transfection of pCMV-FBXO45 vs pCMV-EV. Knockdown/knockout efficiency confirmed by Western blot.",
  },
  treatments: {
    title: "Drug Treatments",
    general: "We treated cells with fulvestrant (the ERα-destroying drug) at different doses and times. We used cycloheximide (CHX) to block new protein production, letting us measure how fast existing proteins break down.",
    expert: "Fulvestrant (ICI 182,780): 100 nM for time-course (0-180 min) and dose-response (0-1000 nM). CHX chase: 100 μg/mL cycloheximide to inhibit translation, harvesting at indicated times. DMSO vehicle controls included for all experiments.",
  },
  readouts: {
    title: "Readouts",
    general: "We measured protein levels using Western blots (a technique that separates and visualizes proteins) and cell growth using MTT assays (a color-based test that measures how many living cells are present).",
    expert: "Western blot: SDS-PAGE, PVDF transfer, immunodetection with anti-ERα (HC-20), anti-FBXO45, and anti-β-actin antibodies. Densitometric quantification via ImageJ, normalized to loading control. MTT assay: 3-(4,5-dimethylthiazol-2-yl)-2,5-diphenyltetrazolium bromide proliferation assay with absorbance at 570 nm. IC₅₀ calculated via nonlinear regression in GraphPad Prism.",
  },
};

export const discussionContent = {
  novelRegulator: {
    title: "FBXO45: A Novel ERα Regulator",
    general: "This is the first study to show that FBXO45 controls ERα protein levels. Before this, FBXO45 was known to target other proteins (like p73 and Par4) for destruction, but no one had linked it to the estrogen receptor.",
    expert: "This study establishes FBXO45 as a previously unrecognized regulator of ERα protein stability. While FBXO45 has been characterized as an E3 ligase for p73, Par4, and Shoc2, its role in ER biology was unknown. Our data demonstrate that FBXO45 modulates both basal ERα turnover and drug-induced degradation, expanding the repertoire of E3 ligases regulating ER signaling.",
  },
  dualRole: {
    title: "The Dual Role — Context-Dependent Regulation",
    general: "The most surprising finding was that FBXO45 behaves completely differently depending on whether ERα is normal or mutated. This \"molecular switch\" behavior has never been seen before for any ERα regulator.",
    expert: "The context-dependent dual functionality of FBXO45 represents a novel paradigm in ER regulation. While FBXO45 promotes WT-ERα degradation (consistent with canonical E3 ligase function), it paradoxically stabilizes Y537S and D538G mutant ERα. This may reflect altered substrate recognition due to LBD conformational changes in the mutants, differential cofactor recruitment, or shifted equilibrium between FBXO45's degradative and non-degradative ubiquitination activities.",
  },
  fulvestrantMechanism: {
    title: "FBXO45 in Fulvestrant-Mediated Degradation",
    general: "FBXO45 is required for fulvestrant to destroy ERα efficiently. Without FBXO45, the drug takes more than twice as long to clear ERα. This suggests FBXO45 is part of the cellular machinery that fulvestrant hijacks.",
    expert: "FBXO45 depletion extends the fulvestrant-induced ERα half-life from 55 to 125 minutes (2.3-fold, p < 0.05), establishing FBXO45 as a required mediator of SERD-induced degradation. The reciprocal upregulation of FBXO45 upon fulvestrant treatment suggests a feed-forward mechanism wherein fulvestrant stabilizes/induces FBXO45 to amplify ERα degradation.",
  },
  therapeuticImplications: {
    title: "Precision Therapy Implications",
    general: "This discovery opens the door to personalized cancer treatment: boost FBXO45 in normal tumors to make drugs work better, or block FBXO45 in mutant tumors to overcome resistance.",
    expert: "The dual role of FBXO45 has direct therapeutic implications: (1) In WT-ERα tumors, enhancing FBXO45 activity could potentiate SERD efficacy; (2) In ESR1-mutant tumors, FBXO45 inhibition could restore fulvestrant sensitivity by destabilizing mutant ERα. FBXO45 expression status may serve as a predictive biomarker for endocrine therapy response, guiding precision medicine approaches.",
  },
};

export const futureDirections = [
  {
    title: "Confirm Direct Interaction",
    description: "Use co-immunoprecipitation (Co-IP) to prove FBXO45 physically binds to ERα",
    icon: "link",
  },
  {
    title: "Ubiquitination Assays",
    description: "Establish that FBXO45 directly ubiquitinates ERα for degradation",
    icon: "tag",
  },
  {
    title: "Map the Degron",
    description: "Identify the exact sequence on ERα that FBXO45 recognizes",
    icon: "map",
  },
  {
    title: "Proteomic Analysis",
    description: "Characterize the full FBXO45 protein complex in breast cancer cells",
    icon: "search",
  },
  {
    title: "Therapeutic Targeting",
    description: "Develop strategies to enhance FBXO45 in WT tumors and inhibit it in mutant tumors",
    icon: "target",
  },
  {
    title: "Biomarker Development",
    description: "Evaluate FBXO45 expression as a predictive biomarker for endocrine therapy response",
    icon: "activity",
  },
];

export const takeHomeMessages = [
  {
    title: "FBXO45 Controls ERα",
    message: "FBXO45 is a newly identified regulator of ERα protein stability in breast cancer cells",
    icon: "shield",
  },
  {
    title: "Required for Drug Action",
    message: "FBXO45 is needed for fulvestrant to efficiently destroy ERα — without it, the drug takes 2.3× longer",
    icon: "pill",
  },
  {
    title: "The Molecular Switch",
    message: "FBXO45 degrades wild-type ERα but stabilizes mutant ERα — a completely opposite role in resistant tumors",
    icon: "repeat",
  },
  {
    title: "Precision Medicine Potential",
    message: "This dual role opens the door to personalized treatments based on a patient's specific ERα mutation status",
    icon: "sparkles",
  },
];

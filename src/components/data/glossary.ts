export interface GlossaryEntry {
  term: string;
  definition: string;
  category: 'protein' | 'technique' | 'drug' | 'concept' | 'mutation' | 'assay';
}

export const glossary: Record<string, GlossaryEntry> = {
  "ERα": {
    term: "ERα",
    definition: "Estrogen Receptor Alpha — a protein that binds estrogen and drives growth in many breast cancers",
    category: "protein",
  },
  "FBXO45": {
    term: "FBXO45",
    definition: "F-box protein 45 — an E3 ubiquitin ligase component that this study shows regulates ERα stability",
    category: "protein",
  },
  "ubiquitin": {
    term: "Ubiquitin",
    definition: "A small protein tag that marks other proteins for destruction by the proteasome",
    category: "protein",
  },
  "proteasome": {
    term: "Proteasome",
    definition: "A molecular machine that breaks down proteins tagged with ubiquitin chains",
    category: "concept",
  },
  "E3 ligase": {
    term: "E3 Ligase",
    definition: "An enzyme that attaches ubiquitin tags to target proteins, marking them for degradation",
    category: "protein",
  },
  "fulvestrant": {
    term: "Fulvestrant",
    definition: "A drug (SERD) that destroys ERα protein — used to treat ER-positive breast cancer",
    category: "drug",
  },
  "SERD": {
    term: "SERD",
    definition: "Selective Estrogen Receptor Degrader — a class of drugs that destroy the estrogen receptor",
    category: "drug",
  },
  "SERM": {
    term: "SERM",
    definition: "Selective Estrogen Receptor Modulator — drugs like tamoxifen that block ERα without destroying it",
    category: "drug",
  },
  "SCF complex": {
    term: "SCF Complex",
    definition: "Skp1-Cullin-F-box — the standard E3 ligase complex that F-box proteins belong to",
    category: "protein",
  },
  "shRNA": {
    term: "shRNA",
    definition: "Short hairpin RNA — a tool to silence (knock down) specific genes",
    category: "technique",
  },
  "CRISPR": {
    term: "CRISPR",
    definition: "A gene-editing tool used to knock out specific genes permanently",
    category: "technique",
  },
  "Western blot": {
    term: "Western Blot",
    definition: "A laboratory technique to detect and measure specific proteins in a sample",
    category: "technique",
  },
  "IC₅₀": {
    term: "IC₅₀",
    definition: "The drug concentration needed to inhibit cell growth by 50%",
    category: "concept",
  },
  "CHX chase": {
    term: "CHX Chase",
    definition: "Cycloheximide chase — an experiment that blocks new protein production to measure protein half-life",
    category: "assay",
  },
  "Y537S": {
    term: "Y537S",
    definition: "A mutation in ERα's ligand-binding domain that causes constitutive activity and treatment resistance",
    category: "mutation",
  },
  "D538G": {
    term: "D538G",
    definition: "Another ERα mutation that causes constitutive receptor activity and endocrine resistance",
    category: "mutation",
  },
  "half-life": {
    term: "Half-life",
    definition: "The time it takes for half of a protein to be degraded in the cell",
    category: "concept",
  },
  "densitometry": {
    term: "Densitometry",
    definition: "Measuring protein band intensity on Western blots to quantify expression levels",
    category: "technique",
  },
  "endocrine resistance": {
    term: "Endocrine Resistance",
    definition: "When breast cancer stops responding to hormone-blocking therapies, often due to ESR1 mutations",
    category: "concept",
  },
  "LBD": {
    term: "LBD",
    definition: "Ligand-Binding Domain — the part of ERα where estrogen and therapeutic drugs bind",
    category: "concept",
  },
  "UPS": {
    term: "UPS",
    definition: "Ubiquitin-Proteasome System — the cell's main protein recycling machinery",
    category: "concept",
  },
  "MTT assay": {
    term: "MTT Assay",
    definition: "A colorimetric test measuring cell viability and proliferation based on metabolic activity",
    category: "assay",
  },
  "degron": {
    term: "Degron",
    definition: "A specific protein sequence recognized by E3 ligases for ubiquitination and degradation",
    category: "concept",
  },
  "PAM": {
    term: "PAM/MYCBP2",
    definition: "The scaffold protein that partners with FBXO45 in its atypical E3 ligase complex",
    category: "protein",
  },
  "F-box protein": {
    term: "F-box Protein",
    definition: "A family of proteins that serve as substrate-recognition subunits in SCF E3 ubiquitin ligase complexes",
    category: "protein",
  },
  "ESR1": {
    term: "ESR1",
    definition: "The gene that encodes Estrogen Receptor Alpha (ERα). Mutations in ESR1 cause endocrine resistance",
    category: "concept",
  },
  "PROTAC": {
    term: "PROTAC",
    definition: "Proteolysis Targeting Chimera — bifunctional molecules that recruit E3 ligases to degrade target proteins",
    category: "drug",
  },
  "CERAN": {
    term: "CERAN",
    definition: "Complete Estrogen Receptor Antagonist — drugs that fully block all ERα transcriptional activity",
    category: "drug",
  },
  "SERCA": {
    term: "SERCA",
    definition: "Selective Estrogen Receptor Covalent Antagonist — drugs that covalently bind and permanently inactivate ERα",
    category: "drug",
  },
  "aromatase inhibitor": {
    term: "Aromatase Inhibitor",
    definition: "Drugs that block the enzyme aromatase, preventing estrogen production in postmenopausal women",
    category: "drug",
  },
};

export const glossaryTerms = Object.keys(glossary);

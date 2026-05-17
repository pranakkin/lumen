export const GBM_DEMO_PROJECT = {
  projectName: 'GBM-TME-001 · Tumor Microenvironment Immunosuppression',
  priorResults: [
    {
      id: 'res-001',
      label: 'scRNA-seq Run 1 — Patient-derived GBM (IDH-wildtype, n=4)',
      content: `10x Chromium scRNA-seq on 4 patient-derived GBM specimens (IDH-wildtype, MGMT-unmethylated). Target: 10,000 cells/sample. Achieved: 8,400–11,200 cells/sample after QC. Sequencing depth: ~52,000 reads/cell.

UMAP clustering (Leiden resolution 0.6, Harmony batch correction): 9 distinct populations.

Cluster 3 (18.2% of cells): High Iba1, CD11b, TMEM119, P2RY12 — confirmed homeostatic/tumor-associated microglial identity. Markedly LOW MHC-II expression (HLA-DR, HLA-DQ, HLA-DP) vs. peripheral macrophages in cluster 7.

Cluster 6 (9.4% of cells): CD8+ T cells. High co-expression of PDCD1 (PD-1), LAG3, TIM3, HAVCR2 — exhausted phenotype confirmed by Tex gene signature score (mean 0.72 vs 0.21 in peripheral blood CD8+).

DEG analysis cluster 3 (microglia) vs cluster 7 (peripheral macrophages):
- Upregulated in microglia: TREM2 (log2FC 3.2, padj<0.001), P2RY12 (log2FC 2.8), CX3CR1 (log2FC 2.1), TMEM119 (log2FC 2.6), SALL1 (log2FC 1.9)
- Downregulated vs macrophages: CIITA (log2FC -2.9, padj<0.001), CD74 (log2FC -2.6), HLA-DRA (log2FC -3.1), HLA-DRB1 (log2FC -2.8), HLA-DMA (log2FC -2.2)

Key implication: Tumor-associated microglia show near-complete suppression of antigen presentation machinery (CIITA-driven MHC-II pathway) while maintaining homeostatic identity markers. This is not simply macrophage-like differentiation.`,
    },
    {
      id: 'res-002',
      label: 'Spatial Transcriptomics Run 1 — FFPE GBM (Visium 10x, n=3 sections)',
      content: `10x Visium spatial transcriptomics on 3 FFPE GBM sections matched to scRNA-seq patients. Resolution: 55μm spots. Spots per section: 2,800–3,400 passing QC.

Spatial findings:
- TREM2-hi / CIITA-lo microglial spots concentrate at tumor-invasive margins (peritumoral zone, 0–500μm from tumor border) and perivascular niches. NOT uniformly distributed.
- CD8+ T cell spots (PDCD1-hi, CD8A+): spatially excluded from EGFR-amplified tumor core. Enriched at tumor-stroma interface. Mean distance from EGFR-hi malignant spots: 340μm vs 85μm in non-GBM CNS tissue controls.
- EGFR amplification (chr7 gain inferred by CNV analysis from scRNA-seq, confirmed spatially): 78% of malignant cell spots.
- PTEN loss (inferred biallelic deletion): 61% of malignant spots.
- SOX2-hi / CD44-hi subpopulation (putative GBM stem-like cells): 11.8% of malignant spots. Concentrated near hypoxic regions (VEGFA-hi, HIF1A-hi, LDHA-hi spots).

Ligand-receptor analysis (CellChat on deconvolved cell types):
- TREM2+ microglia → Tumor cells: APOE–TREM2 axis top interaction (score 0.84, p<0.001)
- GBM cells → CD8+ T cells: LGALS9–HAVCR2 (galectin-9 / TIM3) immunosuppressive axis (score 0.71)
- GBM cells → Microglia: EGFR ligand (TGFA, AREG) → EGFR signaling detected in microglial spots adjacent to tumor (score 0.58)

Key implication: Spatial data supports paracrine EGFR ligand signaling from GBM cells to adjacent microglia as a potential mechanism for microglial CIITA suppression. The APOE-TREM2 axis is simultaneously active, making it impossible to attribute MHC-II suppression to either mechanism from expression data alone.`,
    },
  ],
  protocols: [
    {
      id: 'prot-001',
      label: '10x Chromium scRNA-seq — GBM Tissue Dissociation Protocol',
      content: `Mechanical + enzymatic dissociation (Miltenyi Tumor Dissociation Kit, human tumor setting). 37°C 30min with rotation. Red blood cell lysis (ACK buffer, 5min RT). Dead cell removal: DAPI exclusion, FACS-sorted into collection buffer. Viability target: >85% (achieved 87–92%). Target capture: 10,000 cells/sample. Library prep: 10x Chromium Next GEM Single Cell 3' v3.1. Sequencing: NovaSeq 6000, 150bp paired-end. Analysis pipeline: CellRanger 7.1 → Seurat v4 (SCTransform normalization, 30 PCs, Harmony integration by patient, Leiden clustering). Doublet removal: DoubletFinder.`,
    },
  ],
  deadPaths: [
    {
      id: 'dead-001',
      label: 'CRISPR-Cas9 CIITA Knockout in Patient-Derived GBM Lines — FAILED (lentiviral delivery)',
      content: `Attempted lentiviral CRISPR-Cas9 CIITA knockout in 3 patient-derived GBM neurosphere lines: GBM08 (EGFR amplified, PTEN null), GBM22 (EGFR amplified, IDH-wt), GBM39 (EGFR non-amplified, control).

Goal: Confirm CIITA transcriptional suppression drives MHC-II loss in GBM-conditioned microglia (indirect test via GBM cell CIITA status).

Protocol: Lentiviral packaging (pLentiCRISPRv2, guide sequences targeting CIITA exon 3). MOI 1, 3, 5 tested. GFP reporter for transduction efficiency.

Outcome:
- GBM08 and GBM22 (EGFR-amplified): <12% GFP+ cells at MOI 5. >80% cell death at MOI 5 in GBM22 within 72h.
- GBM39 (EGFR non-amplified): 58% GFP+ at MOI 5, acceptable efficiency. CIITA protein reduction confirmed by western (65% knockdown).

Failure mechanism: High replication stress in EGFR-amplified lines sensitizes cells to integrating viral vectors. Lentiviral integration triggers DNA damage response and apoptosis preferentially in chromosomally unstable cells.

RULED OUT: Lentiviral CRISPR delivery for EGFR-amplified GBM lines.
VIABLE ALTERNATIVE: Electroporation-based Cas9 RNP delivery or dCas9-KRAB CRISPRi via non-integrating mRNA/RNP approach. These avoid integration stress.`,
    },
    {
      id: 'dead-002',
      label: 'Healthy Donor PBMC Co-culture Killing Assay — INCONCLUSIVE',
      content: `CD8+ T cells isolated from 3 healthy donor PBMCs (negative selection, >95% purity) co-cultured with GBM neurospheres at E:T ratios 1:1, 5:1, 10:1. 72h co-culture. Readout: specific lysis by LDH release assay.

Outcome: <8% specific lysis across all E:T ratios in all GBM lines. Positive control (NY-ESO-1 peptide-pulsed melanoma line with antigen-matched T cells): 41% specific lysis at 5:1.

Confound identified: Healthy donor T cells lack tumor-antigen-specific TCRs. Cannot distinguish intrinsic GBM immune resistance from simply absent TCR recognition.

RULED OUT: This assay format for modeling GBM immunoresistance without: (a) antigen-matched T cells or patient-derived TILs, or (b) TCR-engineered T cells with defined GBM antigen specificity.`,
    },
  ],
  literature: [
    {
      id: 'lit-001',
      label: 'Friebel et al. 2020, Cell — Single-cell characterization of human GBM immune cells',
      content: 'Identified distinct TREM2+ immunosuppressive myeloid subpopulation in human GBM. TREM2-high expression correlated with poor survival and resistance to checkpoint blockade. This subpopulation is transcriptionally distinct from homeostatic microglia and peripheral macrophages.',
    },
    {
      id: 'lit-002',
      label: 'Klemm et al. 2020, Nature — Interrogation of the microenvironmental landscape in brain tumors',
      content: 'TREM2-hi myeloid cells selectively accumulate in IDH-wildtype GBM. APOE signaling upstream of TREM2 activation in tumor-associated myeloid cells. MHC-II suppression in tumor-associated macrophages identified as independent of peripheral macrophage infiltration rate.',
    },
    {
      id: 'lit-003',
      label: 'Chen et al. 2021, Cancer Cell — EGFR amplification drives immune evasion via STAT3-CIITA axis',
      content: 'EGFR amplification in GBM correlated with downregulation of antigen presentation genes including CIITA, HLA-A/B/C. Proposed mechanism: EGFR → JAK2/STAT3 → CIITA transcriptional suppression. Partial rescue of MHC-I (not MHC-II) expression with erlotinib in vitro. Effect was cell-autonomous (seen in isolated tumor cells, not requiring myeloid co-culture).',
    },
  ],
  openQuestions: [
    'Is CIITA suppression in TREM2+ tumor-associated microglia driven by paracrine EGFR ligand signaling from GBM cells, or by TREM2 pathway activation independently?',
    'Does spatial co-localization of TREM2+ microglial spots with CD8+ T cell exclusion zones predict anti-PD1 non-response in IDH-wildtype GBM?',
    'Can electroporation-based CRISPRi (dCas9-KRAB) rescue MHC-II expression in TREM2+ microglia co-cultured with EGFR-amplified GBM cells?',
  ],
  competingExplanations: [
    {
      id: 'exp-A',
      name: 'EGFR→STAT3→CIITA: paracrine GBM-to-microglia suppression',
      confidence: 0.62,
      trend: 'strengthening',
      supportingCount: 4,
      contradictingCount: 1,
      description:
        'Tumor-cell-secreted EGFR ligands (TGFA, AREG) activate STAT3 in adjacent tumor-associated microglia via paracrine signaling, suppressing CIITA transcription and downstream MHC-II expression. Supported by spatial ligand-receptor data showing EGFR ligand signal from tumor → microglial spots.',
    },
    {
      id: 'exp-B',
      name: 'APOE→TREM2: intrinsic microglial antigen presentation suppression',
      confidence: 0.48,
      trend: 'stable',
      supportingCount: 3,
      contradictingCount: 1,
      description:
        'Tumor-derived APOE activates TREM2 signaling in microglia, shifting them toward a phagocytic, anti-inflammatory state that intrinsically suppresses antigen presentation machinery (CIITA, MHC-II), independent of EGFR-STAT3. TREM2-CIITA suppression would occur even without direct GBM-microglial contact.',
    },
    {
      id: 'exp-C',
      name: 'HIF1A-driven hypoxic suppression of myeloid MHC-II (global effect)',
      confidence: 0.27,
      trend: 'weakening',
      supportingCount: 1,
      contradictingCount: 3,
      description:
        'Hypoxic tumor core (HIF1A-hi, VEGFA-hi) globally suppresses MHC-II across all tumor-associated myeloid cells via HIF1A-mediated transcriptional repression, not through TREM2 or EGFR-specific mechanisms. Predicted to affect macrophages and microglia equally.',
    },
  ],
}

export const EMPTY_PROJECT = {
  projectName: 'New Project',
  priorResults: [],
  protocols: [],
  deadPaths: [],
  literature: [],
  openQuestions: [],
  competingExplanations: [],
}

export type ChannelSpeed = 'fast' | 'medium' | 'slow';

export interface DomainRow {
  id: string;
  domain: string;
  citations: string;
  whyMathBinds: string;
  channelSpeedLabel: string;
  speedBucket: ChannelSpeed;
  whereValueSettles: string;
  theObservable: string;
  thesisVerdict: string;
  hiddenBottleneck: string;
  builderWedge: string;
}

export const DOMAIN_MATRIX: DomainRow[] = [
  {
    id: 'chip-design',
    domain: 'Chip design and verification',
    citations: '[17]',
    whyMathBinds: 'Circuit correctness and equivalence can be proven formally prior to tape-out',
    channelSpeedLabel: 'Fast, already shipping',
    speedBucket: 'fast',
    whereValueSettles: 'SNPS and CDNS near-term; hyperscaler silicon teams (AMZN in-house)',
    theObservable: 'A frontier AI lab publicly names a chip designer as a formal verification customer',
    thesisVerdict:
      'Design velocity accelerates first, yet raw cloud compute deflation lags because cheaper verification spawns more custom ASICs chasing fixed fab capacity.',
    hiddenBottleneck:
      'Leading-edge wafer starts, CoWoS advanced packaging, HBM supply, and datacenter substation power.',
    builderWedge:
      'Natural-language-to-SVA/Lean property synthesizers and formal equivalence wrappers for custom inference and RISC-V blocks.'
  },
  {
    id: 'cloud-safety',
    domain: 'Cloud and agent safety',
    citations: '[10] [11]',
    whyMathBinds: 'Autonomous tool use requires deterministic proof rather than probabilistic testing',
    channelSpeedLabel: 'Fast, already shipping',
    speedBucket: 'fast',
    whereValueSettles: 'Hyperscale cloud platforms (AMZN, MSFT, GOOGL) and policy middleware',
    theObservable: 'A major cloud provider introduces separate pricing for a verified-agent execution tier',
    thesisVerdict:
      'The most immediate software market for independent builders: enterprises cannot grant treasury or production API access on heuristic guardrails alone.',
    hiddenBottleneck:
      'Translating ambiguous compliance documents and IAM rules into unambiguous finite-state safety policies.',
    builderWedge:
      'Proof-carrying agent gateway compiling RBAC, spend caps, and data-egress rules into Z3/Lean invariants checked before every tool call.'
  },
  {
    id: 'cryptography',
    domain: 'Cryptography and key management',
    citations: '[4] [19]',
    whyMathBinds: 'Formal hardness reductions dictate how long a cryptographic standard survives',
    channelSpeedLabel: 'Fast',
    speedBucket: 'fast',
    whereValueSettles: 'Post-quantum chip/key vendors (LAES up); vulnerable schemes (ARQQ down); MSFT/IBM neutral',
    theObservable: 'NIST revises a lattice parameter set following newly published hardness proofs',
    thesisVerdict:
      'Sharp asymmetric catalysts: automated proof and cryptanalysis tools reprice post-quantum assumptions well ahead of physical hardware upgrades.',
    hiddenBottleneck:
      'Multi-year enterprise PKI migration schedules and hardware root-of-trust replacement cycles.',
    builderWedge:
      'Crypto-agility protocol scanners and Lean-verified post-quantum handshake templates for embedded and cloud TLS.'
  },
  {
    id: 'optimization-ops',
    domain: 'Optimization-heavy operations',
    citations: '[2] [22]',
    whyMathBinds: 'Convex and Lagrangian dual bounds govern scheduling, routing, and dispatch',
    channelSpeedLabel: 'Medium, 1–3 years',
    speedBucket: 'medium',
    whereValueSettles: 'GOOGL first, followed by freight networks, grid operators, and market makers',
    theObservable: 'A second major operator attributes fuel or compute savings to an AI-discovered heuristic',
    thesisVerdict:
      'Dual feasibility certificates solve the trust gap: operators adopt fast AI dispatch heuristics once a kernel bounds the worst-case optimality gap.',
    hiddenBottleneck:
      'Legacy SCADA/ERP telemetry lag, regulatory dispatch constraints, and stochastic real-world disruptions.',
    builderWedge:
      'Certificate-emitting heuristic optimizers for regional microgrids, GPU cluster scheduling, and freight routing.'
  },
  {
    id: 'storage-comms',
    domain: 'Storage, compression and communications',
    citations: '[20]',
    whyMathBinds: 'Information-theoretic packing and coding bounds set hardware density ceilings',
    channelSpeedLabel: 'Medium to slow',
    speedBucket: 'medium',
    whereValueSettles: 'Memory, optical networking, and controller silicon suppliers',
    theObservable: 'A hardware standards body cites a post-2026 coding or packing bound',
    thesisVerdict:
      'The true catalyst for violent compute-cost deflation: tighter error-correcting codes and KV-cache packing expand bandwidth without waiting for new fabs.',
    hiddenBottleneck:
      'IEEE and JEDEC standards ratification timelines and backward-compatibility requirements across server fleets.',
    builderWedge:
      'Automated discovery and formal verification of low-latency ECC, tensor-quantization packing, and lossless storage codecs.'
  },
  {
    id: 'academic-publishing',
    domain: 'Academic publishing and assessment',
    citations: '[6] [14]',
    whyMathBinds: 'Peer review collapses into a formal certificate only in axiomatized disciplines',
    channelSpeedLabel: 'Medium',
    speedBucket: 'medium',
    whereValueSettles: 'Legacy STM publishers (RELX, WLY, CLVT, PSON) face margin erosion',
    theObservable: 'A peer-reviewed mathematics journal accepts a machine-checked certificate instead of a human referee',
    thesisVerdict:
      'Verification unbundles validity certification from prestige journals in math, CS, and formal economics, while empirical fields retain experimental peer review.',
    hiddenBottleneck:
      'Academic tenure incentives and non-formalizable wet-lab disciplines where replication cannot be compiled.',
    builderWedge:
      'Executable preprint and sorry-audit platform turning mathematical submissions into verified dependency graphs.'
  },
  {
    id: 'quantum-computing',
    domain: 'Quantum computing',
    citations: '[19] [25]',
    whyMathBinds: 'Classical complexity and dequantization bounds fence in quantum-advantage claims',
    channelSpeedLabel: 'Medium',
    speedBucket: 'medium',
    whereValueSettles: 'Pure-play quantum equities (IONQ, INFQ, QTUM) carry downside repricing risk',
    theObservable: 'A verified classical hardness or simulation bound lands directly on a problem marketed by a vendor',
    thesisVerdict:
      'Formal AI exploration accelerates classical tensor-network and dequantization algorithms, repeatedly narrowing the commercial window for noisy quantum hardware.',
    hiddenBottleneck:
      'Fault-tolerant error correction overhead vs. rapidly improving classical formal-heuristic baselines.',
    builderWedge:
      'Live Classical-vs-Quantum Bound Observatory tracking new classical upper bounds against marketed quantum benchmarks.'
  },
  {
    id: 'materials-chemistry',
    domain: 'Materials and chemistry',
    citations: '[20] [21]',
    whyMathBinds: 'Packing and symmetry constrain crystal structure, yet physical synthesis governs viability',
    channelSpeedLabel: 'Slow, 5+ years',
    speedBucket: 'slow',
    whereValueSettles: 'Synthesis, deposition, and characterization equipment—not pure materials software',
    theObservable: 'An AI-discovered material clears pilot-to-industrial-scale chemical synthesis',
    thesisVerdict:
      'Explains the SDGR dilemma and mirrors the cell biology reconstruction wall: structural prediction gets commoditized unless bound to proprietary physical synthesis and assay loops.',
    hiddenBottleneck:
      'Precursor availability, reaction yield, metastable phases, and chemical-plant scale-up engineering.',
    builderWedge:
      'Synthesis-constrained crystal and retrosynthesis gate enforcing stoichiometry, thermodynamic hull, and lab-catalog feasibility before wet-lab runs.'
  }
];

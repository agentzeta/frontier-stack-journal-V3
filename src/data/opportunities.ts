export type OpportunityCategory = 'build' | 'grants' | 'hackathons' | 'leadership';

export interface OpportunityItem {
  id: string;
  category: OpportunityCategory;
  title: string;
  sponsorOrMarket: string;
  horizonOrScale: string;
  eligibilityOrFocus: string;
  summary: string;
  linkHint?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  isLiveScraped?: boolean;
}

export const OPPORTUNITIES: OpportunityItem[] = [
  // BUILD & PRODUCT OPPORTUNITIES
  {
    id: 'build-agent-compiler',
    category: 'build',
    title: 'Proof-Carrying Agent Policy Compiler',
    sponsorOrMarket: 'Enterprise AI Governance · Fast Channel',
    horizonOrScale: 'Open-Core / Infrastructure Software',
    eligibilityOrFocus: 'Lean 4 / SMT verification & MCP permission engines',
    summary:
      'Compile plain-English compliance, treasury, and IAM access policies into deterministic formal invariants that gate every autonomous agent tool call with a verifiable certificate before execution.'
  },
  {
    id: 'build-bn254-pqc-migrator',
    category: 'build',
    title: 'BN254 Exposure Scanner & STARK/PQC Migration Kit',
    sponsorOrMarket: 'Cryptography & Protocol Security · Immediate Catalyst',
    horizonOrScale: 'Security Tooling & Verifier Infrastructure',
    eligibilityOrFocus: 'BLS12-381 & hash-based STARK wrapper engineering',
    summary:
      'Scan on-chain verifier bytecode to flag immutable versus upgradeable Groth16/BN254 exposure and simplify migration toward post-quantum STARK or BLS12-381 commitments.'
  },
  {
    id: 'build-sorry-auditor',
    category: 'build',
    title: 'Specification & Sorry-Closure Auditor for Formal Libraries',
    sponsorOrMarket: 'AI-for-Math & Verified Code · Fast Channel',
    horizonOrScale: 'Developer Tooling',
    eligibilityOrFocus: 'Lean 4 environment graph inspection',
    summary:
      'Render complete transitive dependency graphs for large AI-generated Lean libraries, flagging hidden axioms, unproved placeholders, and semantic drift between English specs and formal theorems.'
  },
  {
    id: 'build-domain-lib',
    category: 'build',
    title: 'Vertical Autoformalization Libraries ("EconCSLib" Model)',
    sponsorOrMarket: 'Applied Mathematics, Mechanism Design & Control',
    horizonOrScale: 'Open Infrastructure',
    eligibilityOrFocus: 'Blind adversarial Lean 4 formalization pipelines',
    summary:
      'Build reusable Lean 4 formalization libraries for underserved quantitative verticals—mechanism design, grid dispatch, or post-quantum lattice bounds—to compound research velocity.'
  },
  {
    id: 'build-coding-bounds',
    category: 'build',
    title: 'KV-Cache & Storage Packing Bound Benchmarks',
    sponsorOrMarket: 'Inference Infrastructure & Memory Systems',
    horizonOrScale: 'Systems Benchmarking',
    eligibilityOrFocus: 'Verifiable distortion solvers + CUDA microbenchmarks',
    summary:
      'Search for tighter error-correcting codes, quantization packing bounds, and memory-layout schedules verified deterministically against open hardware latency models.'
  },
  {
    id: 'build-quantum-watch',
    category: 'build',
    title: 'Classical-vs-Quantum Hardness Observatory',
    sponsorOrMarket: 'Cryptanalysis & Quantum Risk Intelligence',
    horizonOrScale: 'Public Index & Telemetry',
    eligibilityOrFocus: 'Continuous arXiv, Lean & ecdlp.live tracking',
    summary:
      'Track every peer-reviewed classical dequantization bound, STNFS pairing reduction, and NIST lattice update mapped directly against cryptographic migration readiness.'
  },
  {
    id: 'build-synthesis-gate',
    category: 'build',
    title: 'Synthesis-Constrained Crystal & Retrosynthesis Gate',
    sponsorOrMarket: 'Materials & Specialty Chemistry',
    horizonOrScale: 'Computational Chemistry Software',
    eligibilityOrFocus: 'Formal stoichiometry & thermodynamic hull constraints',
    summary:
      'Prevent generative materials models from emitting unsynthesizable candidates by enforcing space-group symmetry, charge neutrality, and precursor availability upfront.'
  },
  {
    id: 'build-riscv-formal',
    category: 'build',
    title: 'Open RISC-V & Inference Core Property Suites',
    sponsorOrMarket: 'Semiconductor Verification · Fast Channel',
    horizonOrScale: 'Hardware Assurance',
    eligibilityOrFocus: 'SystemVerilog Assertions & Lean equivalence checking',
    summary:
      'Publish formal invariant regression suites for open RISC-V instruction pipelines and custom matrix-multiplication blocks prior to silicon tape-out.'
  },

  // GRANTS & FELLOWSHIPS
  {
    id: 'grant-nsf-quantumx',
    category: 'grants',
    title: 'NSF Quantum+X Grand Research Challenge ($33M Prize Competition)',
    sponsorOrMarket: 'U.S. National Science Foundation · Biotech, Energy & Finance Partners',
    horizonOrScale: '$33M Total Prize Pool · 3 Years / 3 Phases (Informational Webinar Jan 27, 2027)',
    eligibilityOrFocus: 'Open to U.S. startups, researchers & cross-border teams with U.S. lead',
    summary:
      'Three-year national prize competition closing the gap between quantum hardware and practical algorithms across Biotech (AbbVie, Moderna), Energy (bp, SLB), and Finance (Citi, JPMorgan, Mastercard, Visa).',
    linkHint: 'nsf.gov/news/nsf-launches-quantumx-grand-research-challenge-33m-national',
    sourceUrl: 'https://www.nsf.gov/news/nsf-launches-quantumx-grand-research-challenge-33m-national'
  },
  {
    id: 'grant-ai-for-math',
    category: 'grants',
    title: 'AI for Math Fund (Renaissance Philanthropy & XTX Markets)',
    sponsorOrMarket: 'Renaissance Philanthropy · XTX Markets ($30M+ Initiative)',
    horizonOrScale: '$100K – $1M Non-Dilutive Grants · 12–24 Months',
    eligibilityOrFocus: 'Open-source mathematical AI infrastructure & formal datasets',
    summary:
      'Philanthropic funding for open-source autoformalization tools, adversarial proof verification harnesses, and shared formal libraries.',
    linkHint: 'renaissancephilanthropy.org',
    sourceUrl: 'https://www.renaissancephilanthropy.org/'
  },
  {
    id: 'grant-darpa-expmath',
    category: 'grants',
    title: 'DARPA expMath & ALPHA Formal Reasoning Programs',
    sponsorOrMarket: 'DARPA Information Innovation Office (I2O)',
    horizonOrScale: 'Federal R&D Tracks & Academic-Industry Teams',
    eligibilityOrFocus: 'Automated lemma decomposition & neuro-symbolic proving',
    summary:
      'Supports breakthroughs in decomposing frontier mathematics and defense-critical systems verification (cryptography, control, and silicon assurance) into verifiable sub-lemmas.',
    linkHint: 'darpa.mil'
  },
  {
    id: 'grant-project-numina',
    category: 'grants',
    title: 'Project Numina Fellowships & Lean FRO Grants',
    sponsorOrMarket: 'Project Numina & Lean Focused Research Organization',
    horizonOrScale: '$50K – $200K Compute & Research Support',
    eligibilityOrFocus: 'Independent & academic formal mathematics researchers',
    summary:
      'Compute and Lean engineering support for researchers advancing compiler scaling, formal probability/optimization, and machine-checked scientific benchmarks.',
    linkHint: 'projectnumina.ai / lean-lang.org',
    sourceUrl: 'https://lean-lang.org/'
  },
  {
    id: 'grant-interpretability-evals',
    category: 'grants',
    title: 'Mechanistic Interpretability & Verifiable Safety Calls',
    sponsorOrMarket: 'UK AISI · FAR.AI · European Research Fellows',
    horizonOrScale: '$75K – $500K Investigator Awards',
    eligibilityOrFocus: 'Causal scrubbing, circuit discovery & oversight benchmarks',
    summary:
      'Research funding aimed at transforming interpretability heuristics into reproducible, causal evaluation harnesses capable of surviving human review saturation.',
    linkHint: 'aisi.gov.uk / far.ai'
  },

  // COMPETITIONS & BENCHMARKS
  {
    id: 'hack-frontiermath-erdos',
    category: 'hackathons',
    title: 'FrontierMath: Erdős & Research-Tier Verification Benchmarks',
    sponsorOrMarket: 'Epoch AI',
    horizonOrScale: 'Open-Problem Formal Verification Benchmark',
    eligibilityOrFocus: 'End-to-end machine-checked proofs or counterexamples in Lean 4',
    summary:
      'Research-grade benchmark formalizing open mathematical conjectures and unpublished proof obligations requiring complete kernel-verified submissions.',
    linkHint: 'epoch.ai/frontiermath',
    sourceUrl: 'https://epoch.ai/frontiermath'
  },
  {
    id: 'hack-icml-ai4math',
    category: 'hackathons',
    title: 'ICML AI for Math Workshop & Semantic Alignment Tracks',
    sponsorOrMarket: 'ICML Workshop Series (incl. ShadowBench)',
    horizonOrScale: 'Peer-Reviewed Workshop & Open Leaderboard',
    eligibilityOrFocus: 'Autoformalization faithfulness & theoretical CS proving',
    summary:
      'Evaluates whether formal Lean statements preserve the true mathematical intent of natural-language specifications alongside end-to-end automated proving.',
    linkHint: 'codabench.org'
  },
  {
    id: 'hack-svil',
    category: 'hackathons',
    title: 'Software Verification in Lean (SVIL) Conference Series',
    sponsorOrMarket: 'Cloud & Systems Formal Methods Community',
    horizonOrScale: 'Applied Verification Showcase',
    eligibilityOrFocus: 'End-to-end verified APIs, cloud auth & cryptographic protocols',
    summary:
      'Connects academic formal-methods researchers and systems teams proving correctness of real-world cloud authorization engines, zero-knowledge circuits, and network routers.'
  },
  {
    id: 'hack-ecdlp-aimo',
    category: 'hackathons',
    title: 'ecdlp.live Discrete-Log Benchmarks & AIMO Open Provers',
    sponsorOrMarket: 'Cryptanalysis & Open-Weight Proving Community',
    horizonOrScale: 'Public Cryptographic & Mathematical Leaderboards',
    eligibilityOrFocus: 'Open B200 GPU sieving kernels & Lean prover efficiency',
    summary:
      'Public benchmarks tracking state-of-the-art sparse linear algebra, pairing-curve cryptanalysis, and open-weight mathematical reasoning models.',
    linkHint: 'ecdlp.live / aimoprize.com',
    sourceUrl: 'https://ecdlp.live/'
  },
  {
    id: 'hack-lean-mathlib',
    category: 'hackathons',
    title: 'Mathlib4 Formalization Priorities & Open Bounties',
    sponsorOrMarket: 'Lean Prover Community',
    horizonOrScale: 'Continuous Open-Source Contribution Backlog',
    eligibilityOrFocus: 'Verified foundations in convex analysis, algebra & PQC bounds',
    summary:
      'Maintained priority list of missing lemmas across probability, optimization, and cryptography blocking downstream formal proofs in Lean 4.',
    linkHint: 'leanprover-community.github.io',
    sourceUrl: 'https://leanprover-community.github.io/'
  },

  // EDITORIAL & FELLOWSHIP CONTRIBUTIONS
  {
    id: 'lead-observable-tracker',
    category: 'leadership',
    title: 'Call for Contributors: Monthly Verification & PQC Observables',
    sponsorOrMarket: 'Frontier Stack Journal · External Contributions Desk',
    horizonOrScale: 'Monthly Peer-Reviewed Research Notes',
    eligibilityOrFocus: 'Primary-source reporting on NIST PQC, ecdlp.live & pqi.fyi',
    summary:
      'Frontier Stack Journal welcomes concise, empirical notes auditing falsifiable changes in cryptographic migration timelines, formal verification adoption, and hardware benchmarks.'
  },
  {
    id: 'lead-transposition-series',
    category: 'leadership',
    title: 'Guest Submissions: Unverifiable-to-Formal Systems Case Studies',
    sponsorOrMarket: 'Frontier Stack Journal · Systems & Science Column',
    horizonOrScale: '2,000–4,500 Word Deep Dives + Public Repo',
    eligibilityOrFocus: 'Practitioners shipping Bridge-and-Oracle architectures',
    summary:
      'Practitioner essays dissecting real deployments pairing generative models with deterministic verification oracles across biology, semiconductor design, and finance.'
  },
  {
    id: 'lead-summit-cfp',
    category: 'leadership',
    title: '2027 Summit Series Call for Technical Interventions',
    sponsorOrMarket: 'Frontier Stack Summits · London, Zurich, Paris, Bengaluru & St. Moritz',
    horizonOrScale: 'January–February 2027 Program Selection',
    eligibilityOrFocus: 'AI architects, cryptographers, interpretability & silicon leads',
    summary:
      'Applications are open via the Speaker Expression of Interest form below or Frontierstack@proton.me for technical briefings across all five 2027 stops.'
  }
];

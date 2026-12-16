export type ArchetypeId =
  | 'state-machine'
  | 'convex-bounds'
  | 'symmetry-conservation'
  | 'hardness-bounds';

export interface TranspositionPreset {
  id: string;
  domainName: string;
  archetype: ArchetypeId;
  archetypeLabel: string;
  unverifiableShell: string;
  formalizableCore: string;
  empiricalOracle: string;
  kernelLanguage: string;
  whereValueSettles: string;
  productWedge: string;
  firstObservable: string;
}

export const TRANSPOSITION_PRESETS: TranspositionPreset[] = [
  {
    id: 'cell-biology-reconstruction',
    domainName: 'Cell Biology & Whole-Cell Reconstruction',
    archetype: 'symmetry-conservation',
    archetypeLabel: 'Conservation, Flux & Causal Bounds',
    unverifiableShell:
      'Non-stationary cellular state, epigenetic feedback, microenvironment signaling, and destructive single-cell sampling that obscures continuous trajectories.',
    formalizableCore:
      'Metabolic flux balance conservation, stoichiometric mass/charge balance, thermodynamic reaction directionality, and formal causal-identifiability constraints across perturbations.',
    empiricalOracle:
      'High-throughput CRISPR perturbation screens, spatial multi-omics, and automated live-cell imaging assays.',
    kernelLanguage: 'Lean 4 / SMT Flux Solvers + Formal Causal Graph Verifiers',
    whereValueSettles:
      'Closed-loop perturbation platforms and high-throughput assay instrumentation; static protein/cell predictors risk commoditization.',
    productWedge:
      'Perturbation-Bound Hypothesis Filter: forces virtual-cell models to satisfy metabolic conservation and identifiability invariants before spending wet-lab assay cycles.',
    firstObservable:
      'A formally constrained virtual-cell model predicts unseen multi-gene perturbation outcomes verified prospectively in automated wet labs.'
  },
  {
    id: 'materials-sdgr',
    domainName: 'Materials & Computational Chemistry (SDGR Lens)',
    archetype: 'symmetry-conservation',
    archetypeLabel: 'Packing, Symmetry & Conservation',
    unverifiableShell:
      'Real-world reaction kinetics, catalyst poisoning, polymorphic crystal nucleation, and plant-scale impurity tolerances.',
    formalizableCore:
      'Space-group crystal symmetries, stoichiometric mass balance, charge neutrality, convex-hull thermodynamic stability bounds, and precursor-graph reachability.',
    empiricalOracle:
      'Automated wet-lab synthesis rigs, XRD/cryo-EM characterization, and deposition equipment throughput.',
    kernelLanguage: 'Lean 4 (algebraic symmetry) + MILP / Convex Hull Solvers',
    whereValueSettles:
      'Synthesis and deposition equipment vendors and closed-loop labs; standalone molecular software faces frontier-model compression.',
    productWedge:
      'Synthesis-Constrained Candidate Gate: blocks generative models from proposing structures without a formally valid stoichiometry and catalog-backed route.',
    firstObservable:
      'A machine-generated material clears pilot-to-industrial synthesis without manual human route redesign.'
  },
  {
    id: 'enterprise-agents',
    domainName: 'Autonomous Enterprise Agents',
    archetype: 'state-machine',
    archetypeLabel: 'State-Machine & Access Invariants',
    unverifiableShell:
      'Ambiguous user prompts, shifting customer context, and unpredictable third-party SaaS responses.',
    formalizableCore:
      'Role-based access control (RBAC), double-entry ledger conservation, spend ceilings, idempotency, and PII non-egress transitions.',
    empiricalOracle:
      'Production API execution logs, sandbox dry-runs, and human exception escalation queues.',
    kernelLanguage: 'Lean 4 / TLA+ / Z3 SMT Policy Compiler',
    whereValueSettles:
      'Cloud platforms pricing verified-agent tiers separately and vertical policy-compiler middleware.',
    productWedge:
      'Proof-Carrying Tool Gateway: every agent action must emit a kernel-checked safety certificate against company policy before hitting production APIs.',
    firstObservable:
      'Hyperscalers introduce a premium verified-execution tier for regulated financial and healthcare agents.'
  },
  {
    id: 'grid-freight',
    domainName: 'Power Grid & Freight Dispatch',
    archetype: 'convex-bounds',
    archetypeLabel: 'Convex & Dual Feasibility Bounds',
    unverifiableShell:
      'Weather volatility, equipment failures, traffic disruptions, and real-time spot price spikes.',
    formalizableCore:
      'Kirchhoff flow laws, thermal line limits, vehicle capacity/time-window constraints, and Lagrangian dual optimality gaps.',
    empiricalOracle:
      'SCADA grid telemetry, GPS fleet sensors, and historical dispatch settlement.',
    kernelLanguage: 'Lean 4 (bound proofs) + Certified LP/SDP Dual Verifiers',
    whereValueSettles:
      'Hyperscaler energy teams first, then freight networks, grid operators, and quantitative market makers.',
    productWedge:
      'Dual-Certificate Heuristic Auditor: pairs fast AI dispatch heuristics with a formal optimality-gap proof so operators trust aggressive schedules.',
    firstObservable:
      'A second public logistics or utility operator attributes measurable fuel or megawatt recovery to an AI-discovered heuristic.'
  },
  {
    id: 'quantum-pqc',
    domainName: 'Post-Quantum Crypto & Quantum Advantage Claims',
    archetype: 'hardness-bounds',
    archetypeLabel: 'Complexity & Hardness Reductions',
    unverifiableShell:
      'Hardware noise profiles, side-channel leakage in physical chips, and long-horizon geopolitical decryption timelines.',
    formalizableCore:
      'Worst-case to average-case lattice reductions, classical simulation upper bounds, and zero-knowledge soundness proofs.',
    empiricalOracle:
      'Physical QPU benchmarking, NIST cryptanalysis competitions, and side-channel power traces.',
    kernelLanguage: 'Lean 4 / EasyCrypt / Rocq',
    whereValueSettles:
      'Post-quantum hardware/key-management winners and risk repricing on vulnerable quantum pure plays.',
    productWedge:
      'Continuous Classical-Bound & NIST Parameter Radar: audits vendor quantum-advantage claims against newly proven classical algorithms.',
    firstObservable:
      'NIST revises a lattice parameter set or a verified classical upper bound lands on a problem marketed by a quantum vendor.'
  },
  {
    id: 'inference-compression',
    domainName: 'AI Storage, KV-Cache & Interconnect Coding',
    archetype: 'symmetry-conservation',
    archetypeLabel: 'Packing, Coding & Density Bounds',
    unverifiableShell:
      'Downstream LLM task perplexity across diverse prompts and thermal throttling in dense server racks.',
    formalizableCore:
      'Shannon rate-distortion envelopes, error-correcting minimum distance bounds, bit-packing alignment, and lossless reversible transforms.',
    empiricalOracle:
      'End-to-end token/sec throughput and perplexity evals on target HBM/GPU hardware.',
    kernelLanguage: 'Lean 4 (coding bounds) + Verified C++/Triton Kernels',
    whereValueSettles:
      'Memory, optical networking, and custom inference silicon suppliers.',
    productWedge:
      'Verified Codec & Packing Synthesizer: discovers hardware-aligned compression schedules that raise effective cluster bandwidth without new wafers.',
    firstObservable:
      'A standards body or hyperscaler adopts a post-2026 coding bound to unlock memory density.'
  },
  {
    id: 'legal-finance-contracts',
    domainName: 'Structured Finance, Auctions & Regulatory Compliance',
    archetype: 'state-machine',
    archetypeLabel: 'Mechanism Design & Contract Invariants',
    unverifiableShell:
      'Judicial discretion, macro liquidity shocks, and strategic counterparty litigation.',
    formalizableCore:
      'Waterfall payout precedence, incentive-compatibility (truthful bidding), collateral-ratio triggers, and regulatory reporting arithmetic.',
    empiricalOracle:
      'Clearinghouse settlement feeds, market order books, and legal precedent databases.',
    kernelLanguage: 'Lean 4 (EconCSLib patterns) + Formal DSLs',
    whereValueSettles:
      'Automated clearing infrastructure, treasury platforms, and institutional risk audit vendors.',
    productWedge:
      'Executable Term-Sheet & Waterfall Verifier: compiles structured credit covenants and auction rules into machine-checked payout invariants.',
    firstObservable:
      'Regulators or clearinghouses accept formal invariant certificates alongside traditional legal opinions.'
  }
];

export interface ArchetypeTemplate {
  id: ArchetypeId;
  label: string;
  formalCoreGuide: string;
  oracleGuide: string;
  kernelStack: string;
  captureRule: string;
}

export const ARCHETYPE_TEMPLATES: Record<ArchetypeId, ArchetypeTemplate> = {
  'state-machine': {
    id: 'state-machine',
    label: 'State-Machine & Access Invariants',
    formalCoreGuide:
      'Isolate every irreversible action, permission boundary, balance conservation rule, and prohibited state transition.',
    oracleGuide:
      'Live API execution logs, sandbox state snapshots, and human exception-escalation metrics.',
    kernelStack: 'Lean 4 / TLA+ / Z3 SMT Solver',
    captureRule:
      'Value settles in the execution gateway that refuses uncertified actions—not in the prompt layer.'
  },
  'convex-bounds': {
    id: 'convex-bounds',
    label: 'Convex & Dual Feasibility Bounds',
    formalCoreGuide:
      'Extract capacity constraints, conservation flows, and Lagrangian dual bounds that certify worst-case optimality gaps.',
    oracleGuide:
      'Real-world sensor telemetry, realized dispatch cost, and empirical latency distributions.',
    kernelStack: 'Lean 4 + Certified LP/SDP Dual Checkers',
    captureRule:
      'Value settles where fast AI heuristics recover physical fuel, grid megawatts, or compute hours with guaranteed safety margins.'
  },
  'symmetry-conservation': {
    id: 'symmetry-conservation',
    label: 'Packing, Symmetry & Conservation',
    formalCoreGuide:
      'Encode structural symmetries, mass/charge conservation, error-correcting distances, or spatial packing limits.',
    oracleGuide:
      'Physical synthesis labs, cellular perturbation assays, hardware silicon benchmarks, and wet-lab yields.',
    kernelStack: 'Lean 4 + MILP / Geometric Constraint Solvers',
    captureRule:
      'Value settles in the physical bottleneck (synthesis equipment, perturbation assays, memory silicon, packaging)—build the filter that guards it.'
  },
  'hardness-bounds': {
    id: 'hardness-bounds',
    label: 'Complexity & Hardness Reductions',
    formalCoreGuide:
      'Formalize worst-case reductions, classical simulation upper bounds, and parameter security margins.',
    oracleGuide:
      'Hardware benchmark runs, standards-body parameter reviews, and adversarial cryptanalysis.',
    kernelStack: 'Lean 4 / EasyCrypt / Rocq',
    captureRule:
      'Value settles in repricing long-duration security standards and challenging fragile advantage claims.'
  }
};

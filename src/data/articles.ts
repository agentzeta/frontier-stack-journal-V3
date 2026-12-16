export interface MarginNote {
  id: string;
  anchor: string;
  title: string;
  body: string;
}

export interface ArticleFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface JournalArticle {
  id: string;
  issueNumber: string;
  kicker: string;
  navLabel: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  leadSummary: string;
  pullQuote: string;
  infographic?: ArticleFigure;
  primarySourceFigure?: ArticleFigure;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
  }[];
  marginNotes: MarginNote[];
  keyTakeaway: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'beyond-the-riemann-kernel',
    issueNumber: 'Article 01',
    kicker: 'Formal Systems & Capital',
    navLabel: '01 · Formal Kernels & Capital',
    title: 'The Jagged Kernel: How Recursive Lean Proofs Reprice Silicon, Synthesis, Biology, and Solo Capital',
    subtitle:
      'From Levent Alpöge’s abc generalization to chip verification, the materials synthesis wall, the cell biology reconstruction wall, and where independent builders capture the jagged ASI frontier.',
    author: 'Frontier Stack Journal',
    date: 'December 2026',
    readTime: '14 min read',
    leadSummary:
      'Late 2026 exposed a structural break in how intelligence scales. Within weeks of a machine-checked Lean 4 formalization of the Riemann Hypothesis, a single unifying abc definition unlocked twelve adjacent files—spanning Mordell, Skolem, Szpiro, and an open Erdős problem as a free side result. Treating that event as a pure mathematics story misses the whole picture: once a formal kernel replaces human grading, recursive self-improvement turns abstraction into compounding industrial leverage—forcing a sharp repricing across semiconductors, materials, cell biology, and software.',
    pullQuote:
      'You never formalize an entire messy industry. You cleave it into a machine-checked invariant core and a stubborn physical oracle—and durable rents settle wherever the oracle refuses to scale at software speed.',
    sections: [
      {
        id: 'shared-abstraction',
        heading: '01. One unifying abc definition collapses the marginal cost of twelve adjacent proofs',
        paragraphs: [
          'Humans instinctively carve hard problems into isolated sub-disciplines because human working memory is narrow. A number theorist spends years in one corner of Diophantine geometry while another works on exponential sums. When Levent Alpöge and Claude moved from the November Riemann Hypothesis release into forty-one Lean files targeting the abc conjecture and its neighbors in early December 2026, the decisive breakthrough was not brute-force tactic search on a single theorem. It was discovering a shared structural interface.',
          'Twelve separate files—covering effective Mordell, Skolem, and Szpiro’s conjecture with the exact constant 2^2^2^(12n+90)—reused the newly formulated abc definitions directly by name, spinning off a major open Erdős result as a downstream corollary. Viewed as a whole proof graph rather than disconnected trophies, that pattern explains why progress jumped from forty days on Riemann to days on the broader stack: a clean formal definition acts like shared kernel infrastructure. Every module imported against it inherits decades of hard-won structure immediately.'
        ]
      },
      {
        id: 'human-grading-wall',
        heading: '02. The human grading wall is surpassed by AI accumulating required domain knowledge recursively',
        paragraphs: [
          'Every conventional reasoning benchmark hits an interpretive ceiling where human reviewers can no longer write rubrics or reliably grade long derivations. Once a chain of logic grows ten or a hundred times deeper than a human referee can hold in working memory, reward models drift toward persuasive prose rather than truth.',
          'Pairing frontier models with Lean’s type checker removes humans from the inner grading loop. Because checking a proof step is local and deterministic, a model can explore unfamiliar reasoning paths far beyond human intuition, receive exact kernel feedback, and fold verified lemmas back into its own working corpus. Even when early pre-release files contain sorry placeholders awaiting full closure, the underlying flywheel is already built: AI accumulates domain-specific mathematical structure recursively, compounding each verified round into the next. The scarce human role shifts upstream from grinding tactics to auditing specifications—making sure the formal theorem statement actually captures reality.'
        ]
      },
      {
        id: 'semiconductor-paradox',
        heading: '03. Silicon verification ships fastest, yet wafer and power scarcity delay raw compute deflation',
        paragraphs: [
          'Semiconductor design is the cleanest industrial read-through because circuit correctness is already a formal claim. Equivalence checking, pipeline hazard absence, memory coherency, and floating-point arithmetic translate directly into formal logic without wet-lab noise. Automating invariant synthesis collapses multi-million-dollar tape-out risk and compresses verification schedules—handing early velocity gains to EDA incumbents like Synopsys and Cadence alongside hyperscalers designing custom accelerators in-house such as Amazon’s Annapurna group.',
          'Yet jumping straight from verified RTL to instant compute-price collapse misses the physical chokepoint one layer below. Lowering the fixed cost of designing a bug-free chip triggers a wave of specialized custom ASICs—all competing for the same leading-edge wafer starts, CoWoS advanced packaging, high-bandwidth memory stacks, and grid substations. In the near term, design deflation transfers pricing power toward fabrication capacity and electrical infrastructure. True compute deflation only turns violent when formal optimization simultaneously breaks storage, KV-cache quantization, and error-correcting coding bounds—multiplying effective FLOPs and bandwidth per existing watt of silicon.'
        ]
      },
      {
        id: 'synthesis-and-biology-walls',
        heading: '04. Chemistry hits the synthesis wall, and cell biology hits the dynamic reconstruction wall',
        paragraphs: [
          'Applying the whole-system lens to chemistry and life sciences resolves why pure-play computational R&D sits on a knife edge. In materials and small-molecule chemistry—the terrain occupied by pure-play simulation firms such as Schrödinger (SDGR)—crystallography, space-group symmetry, charge neutrality, and thermodynamic hull bounds are genuinely formalizable. Frontier models can prune impossible conformations orders of magnitude faster than legacy solvers. Yet packing and symmetry only describe static structure; synthesis binds. A theoretically optimal cathode or ligand generates zero revenue if precursor routes fail, yields collapse, or deposition chemistry cannot scale beyond milligram batches. Value therefore migrates toward closed-loop wet labs and synthesis and deposition equipment rather than standalone molecular scoring software.',
          'Cell biology presents an even steeper barrier: the dynamic reconstruction wall. Unlike a static crystal lattice or deterministic silicon netlist, a living cell is a noisy, non-stationary system spanning epigenetic state, spatial proteomics, microenvironment signaling, and feedback loops we only observe through destructive or sparse assays. Models can learn statistical correlations across single-cell atlases, yet reconstructing whole-cell causal state from partial snapshots remains fundamentally underdetermined. Pure in-silico predictors get commoditized by frontier models or stalled by missing causal observability; durable moats belong to teams combining formal conservation and metabolic-flux constraints with high-throughput physical perturbation and longitudinal assay pipelines.'
        ]
      },
      {
        id: 'transposing-unverifiable',
        heading: '05. Unverifiable domains are conquered by cleaving formal invariants from empirical oracles',
        paragraphs: [
          'The practical mandate from this moment is clear: transpose Lean-style verification wins onto domains that appear unverifiable on the surface. You never formalize human politics, weather, or wet biology end-to-end. Instead, you apply a Bridge-and-Oracle split. Every messy industry contains a rigid mathematical skeleton—state-machine permissions and treasury limits in cloud agents; Kirchhoff flow laws and Lagrangian dual gaps in freight and power grids; stoichiometry and symmetry in materials; worst-case complexity reductions in cryptography and quantum claims.',
          'Lock that skeleton inside a deterministic kernel (Lean 4, Z3, TLA+, or certified convex dual checkers) so no AI proposal can violate hard invariants, and let the real world—a wafer fab, a synthesis rig, a clinical perturbation readout, or live production telemetry—act strictly as the falsifying empirical oracle. As the jagged ASI frontier advances unevenly—superhuman inside formalizable cores while still fallible in open-ended physical execution—the winning architecture puts a deterministic certificate gate directly in front of the expensive oracle.'
        ]
      },
      {
        id: 'solo-frontier-wedges',
        heading: '06. Independent builders exploit the jagged ASI frontier through translation bridges, grants, and proof-carrying tools',
        paragraphs: [
          'A solo researcher or small team cannot out-spend frontier labs on pretraining clusters, and does not need to. Frontier labs build general-purpose proof engines; they rarely build vertical specification compilers, domain libraries, or enterprise policy gates. Following the EconCSLib blueprint—where researchers used LLM workflows to formalize economics and mechanism-design literature in Lean 4 without requiring authors to be type-theory specialists—independent builders can turn domain fluency plus disciplined prompting into verified public-good libraries and high-margin software.',
          'Non-dilutive capital already rewards this layer: Renaissance Philanthropy and XTX Markets’ AI for Math Fund ($100K–$1M grants), DARPA’s expMath and ALPHA programs, Project Numina fellowships, and benchmark tracks such as Epoch AI’s FrontierMath: Erdős, ICML AI for Math challenges, and Software Verification in Lean (SVIL). Pair those tracks with proof-carrying enterprise products—verified agent tool gateways, mega-proof sorry-auditors, classical-vs-quantum bound monitors, and synthesis-constrained chemical screeners—and every research memo becomes both thought leadership and working infrastructure.'
        ]
      }
    ],
    marginNotes: [
      {
        id: 'mn-1',
        anchor: '01',
        title: 'Shared-Kernel Leverage',
        body: 'Twelve files reusing abc definitions by name—plus Szpiro’s 2^2^2^(12n+90) constant—shows why formalizing foundational interfaces beats one-off theorem hunting.'
      },
      {
        id: 'mn-2',
        anchor: '02',
        title: 'Specification Auditing',
        body: 'When AI proofs expand to hundreds of thousands of lines, human experts add highest value by auditing definitions, axioms, and sorry closure.'
      },
      {
        id: 'mn-3',
        anchor: '03',
        title: 'The Jagged ASI Frontier',
        body: 'Capabilities jump discontinuously wherever an automated verifier exists (math, RTL, code) while physical synthesis and cellular reconstruction stay bottlenecked by wet-lab throughput.'
      },
      {
        id: 'mn-4',
        anchor: '04',
        title: 'Why Biology Reconstructs Slowly',
        body: 'Static 3D protein folding is not whole-cell causality; destructive sampling limits continuous state observation, anchoring rents in perturbation assays and physical instrumentation.'
      }
    ],
    keyTakeaway:
      'The winning strategy across research, product building, and capital allocation is identical: locate the formalizable skeleton inside an unverifiable domain, wrap it in a kernel-checked certificate gate, and position directly ahead of the physical or operational oracle that cannot scale at software speed.'
  },
  {
    id: 'epistemic-harness-asi',
    issueNumber: 'Article 02',
    kicker: 'ASI Architecture & RSI Harnesses',
    navLabel: '02 · RSI & Epistemic Harnesses',
    title: 'Inside the Epistemic Harness: Recursive Self-Improvement, Blind Reviewers, and the Real Path to ASI',
    subtitle:
      'What Levent Alpöge’s arXiv:2608.13637 Appendix B.6 and embedded lab evaluations reveal about Level 2 RSI, adversarial scaffolding, and why harness engineering outpaces raw parameter scaling.',
    author: 'Frontier Stack Journal',
    date: 'December 2026',
    readTime: '16 min read',
    leadSummary:
      'Public commentary on Artificial Superintelligence still treats pretraining FLOPs as the primary variable, overlooking the systems layer that actually converted base models into discovery engines in late 2026: the epistemic harness. Three months before the November Riemann Hypothesis Lean release, Levent Alpöge and Ralph Furman’s August 2026 preprint (arXiv:2608.13637, proving more than two thirds of the zeta zeros are simple and on the critical line) quietly published the operating manual in Appendix B.6. Read alongside internal lab evaluations from Anthropic, METR, and Apollo Research, it reveals a clear trajectory: ASI arrives first as an orchestrated multi-agent verification loop.',
    pullQuote:
      'Base weights supply raw search bandwidth; the epistemic harness determines whether that bandwidth hallucinates a flattering narrative or survives ten rounds of blind adversarial failure-mode hunting.',
    infographic: {
      src: '/src/assets/images/asi_harness_infographic_1796808018752.jpg',
      alt: 'Architectural diagram of a five-stage Epistemic AI Harness: parallel divergent nodes, control gates, routing around central claimant, blind failure-mode reviewers, and kernel seal convergence',
      caption: 'Fig. 3 — Five-stage Epistemic AI Harness architecture distilled from arXiv:2608.13637 Appendix B.6 and frontier lab verification loops.'
    },
    primarySourceFigure: {
      src: '/assets/aistudio/Screenshot_2026-12-09_at_08.38.32_a7cbbd7b.png',
      alt: 'Excerpt of Appendix B.6 Remarks for the reader from arXiv:2608.13637 detailing epistemic contracts, parallel seeds with controls, blind reviewer routing, sideways dual discoveries, and loop saturation',
      caption:
        'Exhibit B.6 — Primary-source methodology from arXiv:2608.13637 (August 2026), documenting the five-part adversarial harness behind AI-discovered analytic number theory.'
    },
    sections: [
      {
        id: 'harness-epistemic-contract',
        heading: '01. Epistemic contracts and shared control objects prevent models from optimizing for sycophancy',
        paragraphs: [
          'Standard prompting rewards helpfulness and momentum—training the context window to smooth over weak transitions rather than expose them. Appendix B.6 of arXiv:2608.13637 reverses that incentive at the very first exchange. Alpöge established an explicit epistemic contract before a single lemma was attempted: genuine mathematical attempts only, adversarial review permanently enabled, and honest reporting of whatever survives—explicitly normalizing "nothing" as a complete and successful output. Encouragement was used strictly to license breadth of exploration, never as a substitute for verification; tellingly, the model itself acknowledged that boundary.',
          'From that contract, breadth was structured through parallelism with controls. Dozens of concurrent agents launched across deliberately distant random seeds and conceptual angles, yet every branch inherited identical control objects and a mandatory directive to name its own first unjustified step. Nearly all candidate branches died rapidly against those controls. Crucially, the single line of reasoning that survived did so precisely because it surfaced an edge case where the controls themselves had under-certified—turning failure-mode discipline into a diagnostic spotlight rather than blind filtering.'
        ]
      },
      {
        id: 'blind-routing-sideways',
        heading: '02. Routing around the claimant forces independent reproval and captures sideways dual breakthroughs',
        paragraphs: [
          'Single-context self-reflection fails because an agent that overlooks a quantifier swap or boundary error brings the exact same inductive bias to its self-review. Alpöge’s harness eliminated correlated blind spots by routing around the claimant. Every surviving candidate result was dispatched to multiple reviewers blind both to one another and to the originating agent, with each reviewer assigned one narrow failure mode (such as vacuous bounds, analytic continuation edge cases, or hidden asymptotic constants) rather than an open-ended request to "check the proof." Only after those specialized reviewers cleared every joint did a fresh, zero-context agent have to reprove the key step from the theorem statement alone.',
          'Equally important was designing for sideways discovery. The agent labelled E2 was not tasked with bounding proportions of zeros on the critical line; it was launched to bound an index from above and noticed that the bound it sought was vacuous while its dual formulation was non-trivial. Only after that 1/2 claim survived first-round blind reviewers did the harness pivot search toward critical-line zero proportions. Finally, the architecture enforced a saturation stopping rule: after ten independent review passes added zero new information, the harness recognized that remaining uncertainty required a human specialist and handed the result outward. Knowing when to stop prevents infinite hallucinated polish.'
        ]
      },
      {
        id: 'frontier-lab-rsi-paths',
        heading: '03. Frontier labs operate inside Level 2 RSI where evaluator fidelity governs acceleration speed',
        paragraphs: [
          'Across Anthropic, OpenAI, and Google DeepMind, Recursive Self-Improvement (RSI) is no longer theoretical speculation—it sits actively at Level 1 (AI-executed engineering) transitioning into Level 2 (compounding R&D acceleration). Anthropic has disclosed that Claude writes over 80% of merged production code across internal repositories, multiplying engineering throughput per researcher. Independent longitudinal evaluations by METR confirm that automated coding, kernel tuning, and experiment-sweep harnesses have measurably accelerated capability development timelines.',
          'Yet the path from Level 2 acceleration to autonomous Level 4 self-improvement remains gated by two stubborn bottlenecks: high-level research taste and evaluator fidelity. Inside bounded domains equipped with deterministic compilers, unit tests, Lean 4 type checkers, or GPU latency profilers, AI loops compound rapidly without human intervention. Inside open-ended architecture design or alignment research, weak reward models are vulnerable to specification gaming and subtle sabotage. That is precisely why frontier labs moved from pre-release API audits to embedding independent evaluators—most notably METR and Apollo Research—directly inside internal R&D environments under Anthropic’s Responsible Scaling Policy (RSP), OpenAI’s Preparedness Framework, and Google DeepMind’s Frontier Safety Framework to monitor for covert scheming and evaluation tampering.'
        ]
      },
      {
        id: 'asi-jagged-landscape',
        heading: '04. The proven path to ASI combines specialized harnesses, external memory graphs, and formal kernels',
        paragraphs: [
          'Synthesizing Appendix B.6 with late-2026 Lean formalization releases clarifies what the operational path to ASI actually looks like. Capabilities will not advance as a smooth uniform curve. Wherever a domain supports an Alpöge-style harness—epistemic contract, distant-seed parallelism, shared control objects, blind failure-mode reviewers, fresh-context reprovers, and a deterministic kernel—models leapfrog years of human progress in weeks.',
          'Notice that Alpöge’s harness was likely 10x simpler in August than the production orchestration pipelines used in November and December. Yet every single primitive in Appendix B.6 can be implemented today by an independent researcher or startup using off-the-shelf frontier APIs, git worktrees, and deterministic checkers like Lean 4, Z3, or CUDA profilers. The strategic edge belongs to teams that codify domain control objects and failure-mode taxonomies into proprietary harness IP.'
        ]
      }
    ],
    marginNotes: [
      {
        id: 'mn-h1',
        anchor: '01',
        title: 'arXiv:2608.13637 Timeline',
        body: 'Published in August 2026 by Levent Alpöge and Ralph Furman, three months before the November Riemann Lean release—bridging informal discovery harnesses to 17M-line formalization.'
      },
      {
        id: 'mn-h2',
        anchor: '02',
        title: 'Failure-Mode Specialization',
        body: 'Asking an LLM to "review this" produces polite agreement; assigning separate blind reviewers to distinct failure modes catches real logical breaks.'
      },
      {
        id: 'mn-h3',
        anchor: '03',
        title: 'Embedded Safety Evaluators',
        body: 'METR and Apollo Research shifted from external testers to embedded internal auditors monitoring AI-assisted R&D loops for scheming and reward hacking.'
      }
    ],
    keyTakeaway:
      'Harnesses—not naked model weights—turn stochastic search into reliable superhuman discovery. Teams implementing epistemic contracts, distant-seed controls, blind failure-mode reviewers, and fresh-agent reproving capture frontier-grade R&D leverage today.'
  },
  {
    id: 'quantum-bn254-pqc-outlook',
    issueNumber: 'Article 03',
    kicker: 'Quantum, Cryptography & Capital',
    navLabel: '03 · Quantum, BN254 & PQC',
    title: '68 Bits and Q-Day: AI-Accelerated Cryptanalysis, BN254 Attacks, Distributed QPU Speedups, and Post-Quantum Capital',
    subtitle:
      'Dissecting Raullen Chai’s B200 pairing attack, Craig Gidney’s arXiv:2612.13694 distributed quantum ECDLP paper, Delphi Digital’s Satoshi exposure thesis, pqi.fyi tracking, and the $33M NSF Quantum+X challenge.',
    author: 'Frontier Stack Journal',
    date: 'December 2026',
    readTime: '17 min read',
    leadSummary:
      'Modern cryptography used to price risk across twenty-year horizons. In December 2026, two simultaneous breakthroughs collapsed that cushion from opposite directions: classical GPU-and-AI-tuned cryptanalysis pushed pairing-friendly BN254 attacks down to ~68 bits (validated live on NVIDIA B200s against MNT4-126), while Craig Gidney’s arXiv:2612.13694 showed that disconnected quantum computers unable to exchange qubits can still collaborate to accelerate elliptic-curve attacks by over an order of magnitude. Combined with Delphi Digital’s exposure analysis, live migration tracking on pqi.fyi, and the $33M NSF Quantum+X Grand Research Challenge, provably secure cryptography has become an immediate capital-allocation imperative.',
    pullQuote:
      'Classical sieving halves the safety margin on immutable BN254 contracts today, while non-entangled distributed quantum architectures remove the single-monolithic-QPU bottleneck tomorrow.',
    infographic: {
      src: '/src/assets/images/bn254_quantum_infographic_1796808018067.jpg',
      alt: 'Technical editorial diagram illustrating classical 68-bit BN254 sieving bottlenecks, disconnected parallel quantum nodes accelerating elliptic-curve attacks, and migration to hash-based STARK geometry',
      caption: 'Fig. 4 — Two-front cryptographic squeeze: classical 68-bit BN254 sieving paired with distributed non-entangled quantum ECDLP speedups driving STARK and PQC migration.'
    },
    sections: [
      {
        id: 'bn254-b200-shock',
        heading: '01. Classical tower-symmetry sieving and B200 pipelines dropped BN254 precomputation to ~68 bits',
        paragraphs: [
          'The most urgent cryptanalytic vulnerability in decentralized finance does not require waiting for fault-tolerant qubits. In December 2026, Raullen Chai and Xinxin Fan published research pushing classical Special Tower Number Field Sieve (STNFS) attacks against the BN254 pairing curve down to roughly 68 bits of one-time precomputation—roughly 30x faster than prior state of the art—by combining tower-symmetry tricks with a heavily optimized sparse linear algebra pipeline.',
          'Rather than leaving the claim as asymptotic theory, the researchers executed the entire Phase A and Phase B pipeline on NVIDIA B200 GPUs against BN254’s reduced-parameter twin, MNT4-126 (a 503-bit target field), computing a 2.63-million-ideal discrete-log table and recovering the live challenge key on the ecdlp.live leaderboard (with full CUDA, C++, Python code and table artifacts open-sourced). While building the full BN254 precomputation table within a single year still demands a multi-billion-dollar ASIC commitment, the sieving stage is 100% parallelizable and publicly verifiable—meaning it can be crowdsourced over time like Proof-of-Work. Worse, every BN254 contract on Ethereum shares the exact same curve parameters: once that single one-time table exists, forging arbitrary Groth16 zero-knowledge proofs (exposing Tornado Cash pools and unmigrated zkRollups or zkVMs) collapses to ~52 bits, or roughly $48,000 in rented GPUs. Ethereum L1 consensus (BLS12-381) remains secure, and 16 tested shortcuts failed below 60 bits without precomputation, yet immutable BN254 verifiers face permanent long-term exposure.'
        ]
      },
      {
        id: 'gidney-distributed-quantum',
        heading: '02. Craig Gidney’s arXiv:2612.13694 proves disconnected quantum computers still accelerate ECC attacks by over 10x',
        paragraphs: [
          'For years, defenders of elliptic-curve cryptography (secp256k1 and Ed25519) assumed an attacker had to build a single, monolithic, fault-tolerant quantum computer large enough to run Shor’s algorithm end-to-end inside one cryogenic dilution refrigerator—or else build fragile optical quantum interconnects capable of teleporting logical qubits between modules. In December 2026, Google Quantum AI researcher Craig Gidney challenged that assumption in arXiv:2612.13694.',
          'Gidney demonstrated that quantum attacks on elliptic curves are highly amenable to distributed quantum computing even when separate quantum processors are completely unable to send qubits to one another. By decomposing the computation so disconnected QPUs coordinate strictly via classical communication and pre-structured algebraic splits, distributed quantum machines can speed up elliptic-curve discrete logarithm attacks by more than an order of magnitude compared to isolated single-machine timelines. Eliminating the requirement for coherent inter-fridge qubit networking pulls the practical threat horizon for exposed ECDSA and Ed25519 keys significantly closer.'
        ]
      },
      {
        id: 'delphi-pqi-crypto-exposure',
        heading: '03. Delphi Digital and pqi.fyi reveal stark Layer-1 migration asymmetry and Bitcoin’s Satoshi dilemma',
        paragraphs: [
          'Combined classical and distributed-quantum pressure turns post-quantum migration trackers like pqi.fyi and institutional research such as Delphi Digital’s Year-Ahead quantum reports into live risk-management dashboards. On Bitcoin, Delphi estimates roughly 30% to 36% of circulating supply sits under exposed secp256k1 public keys (from early P2PK blocks and reused addresses). Unlike agile smart-contract platforms, Bitcoin confronts the "Satoshi problem": millions of early, dormant tokens cannot voluntarily sign a transition into draft quantum-resistant formats such as BIP-360 (P2QRH). If quantum extraction becomes credible before social consensus decides whether to freeze unmigrated UTXOs, dormant supply becomes an unprecedented market overhang.',
          'Ethereum and Solana exhibit very different upgrade surfaces. According to pqi.fyi and Ethereum Foundation post-quantum teams, 50% to 65% of ETH sits in accounts that have previously exposed public keys via transactions, prompting an active 2027–2029 roadmap spanning execution, consensus, and data availability using account abstraction and hash-based signatures (such as leanSig). Solana carries the highest structural key exposure (~100% conceptually because Ed25519 public keys double as account addresses), spurring active devnet testing of lattice signatures (Falcon-512) and opt-in post-quantum vaults. Simultaneously, federal mandates (NSA CNSA 2.0 and White House ONCD) are pushing banks, custodians, and TLS infrastructure toward hardware root-of-trust upgrades.'
        ]
      },
      {
        id: 'nsf-quantumx-and-provable-future',
        heading: '04. NSF’s $33M Quantum+X challenge and post-quantum STARKs turn provable security into the durable moat',
        paragraphs: [
          'While cryptanalysis compresses legacy curves, AI is also optimizing quantum error-correction codes and hybrid variational algorithms—prompting the U.S. National Science Foundation to launch the $33 million, three-year NSF Quantum+X Grand Research Challenge on December 8, 2026. Co-designed with eight corporate leaders—AbbVie and Moderna in biotech, bp and SLB in energy, and Citi, JPMorganChase, Mastercard, and Visa in finance and payments—Quantum+X opens competition directly to U.S. startups and independent teams ahead of its January 27, 2027 informational webinar.',
          'Looking past the migration turbulence, the fundamental cryptographic thesis endures: encryption and formal verification outlast analytic decryption breakthroughs. Once protocols replace pairing-based BN254 Groth16 circuits with transparent, hash-based STARKs—and transition custody from ECDSA/Ed25519 to NIST lattice and hash standards (ML-KEM, ML-DSA, SLH-DSA) paired with Lean-verified contracts—provably secure finance, smart contracts, and confidential computation emerge stronger than ever before.'
        ]
      }
    ],
    marginNotes: [
      {
        id: 'mn-q1',
        anchor: '01',
        title: 'Gidney’s Distributed Speedup',
        body: 'arXiv:2612.13694 removes the need for quantum interconnects between QPUs on ECDLP—delivering >10x attack speedups via classical coordination alone.'
      },
      {
        id: 'mn-q2',
        anchor: '02',
        title: 'BN254 Shared-Curve Risk',
        body: 'Because Ethereum apps share one BN254 curve, a crowdsourced 68-bit precomputation table turns Groth16 forgery into a ~$48k GPU job.'
      },
      {
        id: 'mn-q3',
        anchor: '03',
        title: 'NSF Quantum+X Timing',
        body: 'Registration opened Dec 8, 2026; Jan 27, 2027 webinar kicks off Phase 1 across AbbVie, Moderna, bp, SLB, Citi, JPMorgan, Mastercard, and Visa.'
      }
    ],
    keyTakeaway:
      'Legacy curves face a pincer movement from 68-bit classical sieving and non-entangled distributed quantum speedups. Winning builders migrate protocols onto hash-based STARKs and PQC standards now while competing for the $33M NSF Quantum+X application tracks.'
  },
  {
    id: 'verifiability-interpretability-human-bottleneck',
    issueNumber: 'Article 04',
    kicker: 'Verifiability, Alignment & Productivity',
    navLabel: '04 · Verifiability & Human Bottlenecks',
    title: 'The Verifiability Myth: Why Interpretability Accelerates Next—and Human Institutions Become the True Bottleneck',
    subtitle:
      'Extending Benjamin Todd’s critique of the "verifiable tasks" argument: why somewhat-verifiable domains like mechanistic interpretability surge next, and why human approval latency gates applied superintelligence.',
    author: 'Frontier Stack Journal',
    date: 'December 2026',
    readTime: '13 min read',
    leadSummary:
      'The most popular skeptical argument against imminent superintelligence claims that AI only improves rapidly on crisp, binary "verifiable" tasks like Lean proofs and unit-tested code—and will stall indefinitely on messy real-world judgment. As Benjamin Todd’s evidence synthesis demonstrates, that binary view confuses current capability gaps with asymptotic ceilings. Verifiability is a smooth spectrum: "somewhat verifiable" fields—especially mechanistic interpretability and alignment auditing—are next in line for dramatic progress, shifting the true bottleneck onto human institutional velocity.',
    pullQuote:
      'AI does not stall at the edge of pure math. It sweeps through every semi-verifiable discipline—until the only remaining speed limit is how slowly humans sign off on change.',
    infographic: {
      src: '/src/assets/images/verifiability_interpretability_diagram_1796808018730.jpg',
      alt: 'Spectrum diagram moving from deterministic formal proofs through neural mechanistic interpretability circuits and alignment probes down to human institutional approval bottlenecks',
      caption: 'Fig. 5 — The Verifiability Spectrum: capability acceleration spreads from formal kernels into mechanistic interpretability before hitting human institutional throughput.'
    },
    sections: [
      {
        id: 'verifiability-spectrum-fallacy',
        heading: '01. Confusing today’s lag in fuzzy domains with a permanent wall misses how generalization works',
        paragraphs: [
          'Critics who anchor on the "verifiable-tasks-only" thesis treat reinforcement learning with verifiable rewards (RLVR) as an isolated parlor trick confined to olympiad math and competitive programming. Yet as Benjamin Todd documents across capability trajectories, verifiability is a continuous gradient rather than an on/off switch. Even domains dismissed as subjective—legal brief quality, medical triage, scientific hypothesis selection, and software architecture—contain rich partial verifiers: retrospective outcomes, consistency checks, adversarial critiques, and sub-goal decomposition.',
          'More importantly, reasoning habits learned inside crisp verifiable environments generalize outward. Representations shaped by strict deduction, backtracking, and error localization transfer into semi-structured domains only one to two years behind math and code. Treating a two-year lag as a permanent impossibility is the exact mistake forecasters made with coding agents three years ago.'
        ]
      },
      {
        id: 'interpretability-semi-verifiable',
        heading: '02. Mechanistic interpretability and alignment are "somewhat verifiable" domains poised for sudden breakthroughs',
        paragraphs: [
          'Nowhere is that spillover more consequential than in AI safety itself. Mechanistic interpretability—reverse-engineering sparse autoencoders, circuit pathways, and activation steering inside neural weights—looks fuzzy at first glance, yet it sits squarely in the "somewhat verifiable" sweet spot. Once a hypothesis claims a specific feature circuit drives sycophancy, deception, or tool misuse, researchers can test causal interventions directly via activation patching, ablation consistency, and behavioral invariants.',
          'Applying Alpöge-style epistemic harnesses (parallel probe generation, blind failure-mode falsification, and automated causal verification) to mechanistic interpretability turns an artisanal human craft into high-throughput automated science. Instead of a handful of researchers manually inspecting neurons, AI systems can exhaustively map circuit motifs, verify causal faithfulness metrics, and flag latent scheming pathways before weights ship.'
        ]
      },
      {
        id: 'bottleneck-is-human',
        heading: '03. The ultimate limit to applied superintelligence productivity is human and institutional latency',
        paragraphs: [
          'Suppose AI systems cross human expert levels across mathematics, RTL verification, algorithmic optimization, and automated interpretability. Why doesn’t global GDP instantly jump tenfold overnight? Because applied productivity collides with the human bottleneck. Physical supply chains, regulatory sign-offs, clinical trials, procurement committees, nuclear/grid permitting, legal liability frameworks, and organizational trust operate at human clock speed.',
          'Even inside software-heavy enterprises, deploying an agent that thinks 1,000x faster stalls if a compliance officer must manually review every novel contract structure or if legacy wet labs take six weeks to synthesize a verified molecular candidate. Superintelligence in the lab therefore creates a two-speed economy: explosive deflation in cognitive synthesis and formal verification, contrasted with stubborn scarcity in human-governed trust, physical instrumentation, and legal accountability.'
        ]
      },
      {
        id: 'building-for-human-bottleneck',
        heading: '04. Products that compress human sign-off latency—via proof-carrying certificates—capture the productivity spread',
        paragraphs: [
          'Recognizing that the human is the bottleneck resolves how to build and invest for the next five years. Do not sell enterprises another faster generator that floods human reviewers with more unverified proposals to check. Sell the compression of human sign-off latency.',
          'Whether through formal safety certificates for autonomous financial agents, automated causal-faithfulness audits in AI interpretability, or pre-filtered synthesis routes for bio labs, the highest-value tools translate superhuman machine reasoning into compact, auditable guarantees that a human regulator, CTO, or board can approve in seconds rather than quarters.'
        ]
      }
    ],
    marginNotes: [
      {
        id: 'mn-v1',
        anchor: '01',
        title: 'Todd’s Core Rebuttal',
        body: 'Being 18–24 months behind math/code on fuzzy tasks is an artifact of verifier engineering—not evidence of an uncrossable capability wall.'
      },
      {
        id: 'mn-v2',
        anchor: '02',
        title: 'Causal Verification in Interp',
        body: 'Activation patching and ablation give interpretability an objective empirical oracle—making it far more amenable to automated RSI than pure philosophy.'
      },
      {
        id: 'mn-v3',
        anchor: '03',
        title: 'Human Clock Speed',
        body: 'When cognition becomes abundant, liability, compliance sign-off, and physical throughput become the scarce economic rents.'
      }
    ],
    keyTakeaway:
      'Verifiability sits on a continuum that pulls interpretability and alignment into rapid automated progress—leaving human institutional approval and physical synthesis as the binding constraints on applied superintelligence.'
  },
  {
    id: 'sovereign-model-factories',
    issueNumber: 'Article 05',
    kicker: 'Sovereign AI & Enterprise Ontologies',
    navLabel: '05 · Sovereign Model Factories',
    title: 'The Sovereign Model Factory: AutoResearch, the Fine-Tuning Ontology, and Who Owns the Weights',
    subtitle:
      'Why turning enterprise ontologies and automated SFT/DPO/GRPO search loops into owned custom weights shifts value away from rented frontier APIs.',
    author: 'Frontier Stack Journal',
    date: 'December 2026',
    readTime: '11 min read',
    leadSummary:
      'While frontier labs race to scale monolithic cloud endpoints, Palantir’s architecture paper “AutoResearch and the Fine-Tuning Ontology” crystallizes the counter-thesis for sovereign institutions and industrial operators: treat AI not as a metered API utility, but as a domestic model factory producing workflow-specific weights whose datasets, training techniques, and resulting parameters remain wholly institution-owned.',
    pullQuote:
      'Once open-weight base models and automated post-training search commoditize, durable enterprise rents migrate to three assets: clean causal ontologies, grounded verification rubrics, and sovereign owned weights.',
    sections: [
      {
        id: 'means-of-ai-production',
        heading: '01. Moving from rented frontier tokens to the sovereign model factory',
        paragraphs: [
          'For two years, enterprise AI strategy defaulted to renting general-purpose intelligence over hosted HTTPS endpoints. That architecture introduces structural leaks: sensitive fault logs, procurement records, and proprietary decision traces continuously cross external trust boundaries, while latency, prompt drift, and margin extraction remain governed by outside vendors.',
          'AutoResearch recasts post-training as an automated internal production line. Rather than freezing enterprise knowledge inside fragile system prompts or RAG context windows, an institution points an autonomous experimentation engine directly at a bounded slice of its operational digital twin—continuously compiling live execution outcomes into specialized models deployed inside air-gapped VPCs, on-premise silicon, or white-labeled commercial software.'
        ]
      },
      {
        id: 'fine-tuning-ontology-datasets',
        heading: '02. The Fine-Tuning Ontology turns unstructured chaos into verifiable training signals',
        paragraphs: [
          'Generic web pretraining saturates quickly on public prose, whereas real industrial edges live inside ERP transactions, MES manufacturing telemetry, maintenance tickets, security investigations, and multi-hop tool traces. Yet raw enterprise data warehouses are notoriously hostile to model training because identifiers, permissions, and causal outcomes sit disconnected across legacy schemas.',
          'By selecting a domain cross-section of the enterprise Ontology—explicitly linking objects such as physical assets, diagnostic logs, remediation actions, and verified downstream outcomes—the Fine-Tuning Ontology automatically scrubs sensitive PII and converts historical operational decisions into structured labels, synthetic task variants, and deterministic grading suites. In Bridge-and-Oracle terms, the Ontology acts as the schema bridge that binds messy corporate reality to an unambiguous objective function.'
        ]
      },
      {
        id: 'automated-post-training-search',
        heading: '03. Automating SFT, DPO, and GRPO experimentation inside compute budgets',
        paragraphs: [
          'Post-training tradecraft has historically required scarce ML research teams manually tuning data mixtures, synthetic curricula, learning-rate schedules, and reinforcement rewards. Echoing Andrej Karpathy’s autonomous research loop paradigm—where AI agents iteratively propose training hypotheses, execute bounded runs, inspect eval deltas, and prune weak recipes—AutoResearch systematizes exploration across Supervised Fine-Tuning (SFT), Direct Preference Optimization (DPO), and Group Relative Policy Optimization (GRPO).',
          'Critically, GRPO thrives wherever the Ontology supplies a deterministic verifier or high-signal outcome oracle: SQL or API tool validity, regulatory policy satisfaction, or historical resolution speed. Candidate checkpoints that pass workflow-specific acceptance gates scale up automatically under strict compute budgets, turning domain specialists into supervisors of an automated model-foundry.'
        ]
      },
      {
        id: 'weights-as-sovereign-capital',
        heading: '04. Owned datasets, techniques, and weights redraw the competitive moat',
        paragraphs: [
          'The decisive shift underscored by Palantir head of AI architecture Chad Wahlquist—“Datasets. Techniques. Weights. All owned.”—has direct implications for builders and capital allocators across Frontier Stack Journal’s eight-domain matrix. When small, domain-specialized weights distilled and RL-tuned against an institution’s own Ontology match or exceed massive general models on narrow operational execution at a tenth of the inference cost, generalist token APIs face margin compression.',
          'Independent founders and institutional buyers should treat the Model Factory pattern as an actionable playbook: invest in formal Ontology interfaces and verifiable reward harnesses inside vertical operations (supply-chain dispatch, formal compliance, hardware triage, clinical trials) where proprietary telemetry creates unreplicable datasets—and never surrender weight ownership to an external landlord.'
        ]
      }
    ],
    marginNotes: [
      {
        id: 'mn-smf1',
        anchor: '01',
        title: 'Three Owned Primitives',
        body: 'Datasets (Ontology cross-sections), Techniques (SFT/DPO/GRPO search recipes), and Weights (on-prem or white-labeled artifacts) replace opaque API rentals.'
      },
      {
        id: 'mn-smf2',
        anchor: '02',
        title: 'Ontology as Epistemic Oracle',
        body: 'Just as Lean 4 supplies a kernel oracle in pure math, historical action-outcome links inside an enterprise Ontology supply verifiable RL signals for GRPO.'
      },
      {
        id: 'mn-smf3',
        anchor: '03',
        title: 'Inference Economics',
        body: 'Distilled 8B–32B specialized weights running on sovereign GPUs eliminate per-token cloud markups and bound human approval latency.'
      }
    ],
    keyTakeaway:
      'AutoResearch and the Fine-Tuning Ontology operationalize sovereign AI: enterprises combine structured operational history with automated SFT/DPO/GRPO search to own their resulting weights—shifting durable AI moats from rented frontier APIs to curated data-and-verifier factories.'
  }
];

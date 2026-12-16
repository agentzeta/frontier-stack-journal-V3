export interface BriefingArticle {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  keyMetricOrTakeaway: string;
}

export interface InstitutionalBriefing {
  id: string;
  publication: string;
  title: string;
  subtitle: string;
  editionMeta: string;
  executiveThesis: string;
  articles: BriefingArticle[];
}

export const INSTITUTIONAL_BRIEFINGS: InstitutionalBriefing[] = [
  {
    id: 'fsj-quantum-briefing',
    publication: 'Frontier Stack — Institutional Briefing',
    title: 'Quantum Computing, Distributed ECC Risk & Post-Quantum Capital Allocation',
    subtitle:
      'A five-part technical and capital markets briefing covering non-entangled distributed quantum attacks, 68-bit BN254 sieving, Layer-1 PQC migration exposure, and the $33M NSF Quantum+X challenge.',
    editionMeta: 'Edition Q1 2027 · Institutional Desk Copy · 5 Research Briefs',
    executiveThesis:
      'Cryptographic risk has compressed from a multi-decade abstraction into an active two-front engineering timeline: classical AI-tuned sieving threatens immutable BN254 pairing contracts today, while distributed quantum architectures remove single-QPU scaling barriers for elliptic curves tomorrow.',
    articles: [
      {
        id: 'qb-01',
        number: 'Brief 01',
        title: 'Non-Entangled Distributed Quantum Attacks on Elliptic Curves (Craig Gidney, arXiv:2612.13694)',
        subtitle: 'Why disconnected QPUs communicating purely classically change CRQC timelines.',
        paragraphs: [
          'For institutional allocators, the standard dismissal of quantum risk rested on a hardware bottleneck: building a single monolithic, fault-tolerant quantum processor with millions of physical qubits inside one cryostat—or solving fragile optical quantum teleportation between modules. Craig Gidney’s December 2026 preprint (arXiv:2612.13694) undermines that comforting timeline.',
          'Gidney demonstrates that quantum attacks on the Elliptic Curve Discrete Logarithm Problem (ECDLP) decompose cleanly across multiple independent quantum computers that cannot send qubits to one another at all. Using classical coordination and structured parallelization, disconnected machines achieve over an order-of-magnitude speedup on elliptic-curve key recovery—shifting risk models from "wait for one giant QPU" toward networked clusters of smaller fault-tolerant modules.'
        ],
        keyMetricOrTakeaway: '>10x ECC attack speedup across disconnected QPUs with zero inter-machine qubit links.'
      },
      {
        id: 'qb-02',
        number: 'Brief 02',
        title: 'Classical Tower-Symmetry Sieving: BN254 at ~68 Bits & $48k Groth16 Forgery Economics',
        subtitle: 'Auditing Raullen Chai & Xinxin Fan’s MNT4-126 NVIDIA B200 demonstration.',
        paragraphs: [
          'Before any quantum computer breaks secp256k1, classical GPU-accelerated cryptanalysis is eroding legacy zero-knowledge curves. By combining tower-symmetry reductions with optimized sparse linear algebra, Raullen Chai and Xinxin Fan reduced BN254’s one-time precomputation complexity to ~68 bits (~30x faster than prior baselines) and proved the full pipeline on NVIDIA B200s against MNT4-126 (503-bit field, 2.63M ideals) on ecdlp.live.',
          'The systemic risk is curve concentration: virtually every BN254 Groth16 contract on Ethereum shares identical curve parameters. While computing the full BN254 table in one year requires multi-billion-dollar ASIC clusters, sieving is 100% parallelizable and crowdsourcable. Once that single table exists, forging arbitrary Groth16 proofs drops to ~52 bits (~$48k in rented GPUs). Upgradeable rollups should migrate toward BLS12-381 or hash-based STARKs immediately; immutable BN254 contracts face permanent exposure.'
        ],
        keyMetricOrTakeaway: '~68-bit one-time shared curve sieve unlocks ~$48k Groth16 proof forgery across immutable BN254 verifiers.'
      },
      {
        id: 'qb-03',
        number: 'Brief 03',
        title: 'Layer-1 Exposure & Migration Matrix: Bitcoin, Ethereum, and Solana (Delphi Digital & pqi.fyi)',
        subtitle: 'Quantifying exposed key supply and governance rigidity across major digital assets.',
        paragraphs: [
          'Live migration trackers such as pqi.fyi and Delphi Digital’s Year-Ahead reports highlight sharp divergence across major Layer-1 protocols. On Bitcoin, 30% to 36% of circulating supply rests under exposed ECDSA secp256k1 keys—creating the "Satoshi problem," where millions of early, inactive coins cannot sign voluntary transitions into BIP-360 (P2QRH), forcing an eventual governance conflict over freezing unmigrated UTXOs.',
          'Ethereum carries 50% to 65% key-exposed ETH yet benefits from active protocol agility: core researchers target comprehensive 2027–2029 resilience across execution and consensus layers via account abstraction and hash-based signatures (leanSig). Solana exhibits near-100% public-key exposure at rest because Ed25519 keys double as addresses, motivating devnet validation of lattice schemes such as Falcon-512 and opt-in PQC vaults.'
        ],
        keyMetricOrTakeaway: 'BTC (~30–36% exposed, rigid governance) vs. ETH (~50–65%, 2027–29 roadmap) vs. SOL (~100% key-addressed, Falcon-512 testing).'
      },
      {
        id: 'qb-04',
        number: 'Brief 04',
        title: 'The $33M NSF Quantum+X Grand Research Challenge & Enterprise Co-Design Tracks',
        subtitle: 'Mapping Biotech, Energy, and Financial Services commercial catalysts in 2027–2029.',
        paragraphs: [
          'Launched December 8, 2026 with a $33 million three-year prize structure, NSF Quantum+X pairs national R&D funding directly with eight corporate co-designers: AbbVie and Moderna (biotech), bp and SLB (energy), and Citi, JPMorganChase, Mastercard, and Visa (finance and payments).',
          'Because the program operates as an open prize competition rather than traditional academic grants—welcoming U.S. startups and independent researchers starting with the January 27, 2027 webinar—the winning strategy focuses on verifiable hybrid quantum-classical algorithms that beat strong classical baselines on real partner benchmarks (fraud graphs, subsurface inversion, molecular Hamiltonians).'
        ],
        keyMetricOrTakeaway: '8 Fortune-500 co-designers defining Phase 1 prize benchmarks starting Q1 2027.'
      },
      {
        id: 'qb-05',
        number: 'Brief 05',
        title: 'Capital & Equity Repricing: Where Post-Quantum Value Settles Once Dust Settles',
        subtitle: 'Separating pure-play quantum hype from PQC silicon, custody, and STARK infrastructure.',
        paragraphs: [
          'As AI-assisted tensor-network algorithms and Lean hardness proofs tighten classical baselines, noisy pure-play quantum hardware equities carry asymmetric downside whenever a classical upper bound lands on a marketed benchmark. Conversely, mandatory CNSA 2.0 enterprise migrations and post-BN254 Web3 upgrades create durable demand for post-quantum semiconductor IP, hardware HSM/MPC custody upgrades, crypto-agility scanners, and transparent hash-based STARK provers.',
          'Institutional desks should monitor four primary-source catalysts quarterly: NIST lattice parameter revisions, ecdlp.live pairing records, Ethereum EIP/BIP-360 governance milestones on pqi.fyi, and NSF Quantum+X Phase 1 commercial benchmarks.'
        ],
        keyMetricOrTakeaway: 'Value settles in PQC hardware roots-of-trust, STARK infrastructure, and verified crypto-agility tooling.'
      }
    ]
  },
  {
    id: 'dsj-tokenisation-briefing',
    publication: 'Digital Securities Journal — Institutional Briefing',
    title: 'Tokenisation & Onchain Capital Markets: From Isolated Pilots to Hybrid Post-Trade Scale',
    subtitle:
      'A five-part market-structure briefing examining DTCC’s $114T Digital Twin rail, BlackRock BUIDL & Kinexys, the UK Digital Securities Sandbox, MiCA/Swiss DLT, and institutional distribution.',
    editionMeta: 'Edition Q1 2027 · Market Structure Desk · 5 Research Briefs',
    executiveThesis:
      'Issuance is no longer the bottleneck in tokenised capital markets—post-trade integration is. With DTCC’s Tokenization Service live, BlackRock scaling onchain funds across Ethereum and Kinexys, and the UK/EU locking in statutory sandboxes through 2032, alpha shifts from minting wrappers to collateral mobility, central-bank-money synchronisation, and verifiable compliance.',
    articles: [
      {
        id: 'ds-01',
        number: 'Brief 01',
        title: 'DTCC Tokenization Service ($114T Custody Twin) Unlocks Collateral Mobility Without Fragmenting Liquidity',
        subtitle: 'Why digital twins inside existing CSD custody beat standalone walled-garden ledgers.',
        paragraphs: [
          'The single largest structural shift in U.S. capital markets is the Depository Trust & Clearing Corporation’s live Tokenization Service (DTS) backed by SEC regulatory clarity. Rather than forcing issuers to abandon $114+ trillion in DTC-held custody and risk liquidity fragmentation, DTS mints onchain "digital twins" directly synchronized with immobilized DTC positions.',
          'Global broker-dealers and clearing banks—including Citi, JPMorgan, Bank of America, and Barclays—are using these digital twins to execute 24/7 collateral mobilization, atomic T+0 repo settlement, and instant margin transfers between traditional prime brokerage books and tokenized treasury venues.'
        ],
        keyMetricOrTakeaway: 'Digital twins bridge $114T+ legacy CSD custody directly into atomic onchain collateral workflows.'
      },
      {
        id: 'ds-02',
        number: 'Brief 02',
        title: 'BlackRock BUIDL, J.P. Morgan Kinexys & The Tokenized Money-Market Treasury Flywheel',
        subtitle: 'How 24/7 yield-bearing tokenized cash transforms corporate and institutional margin.',
        paragraphs: [
          'BlackRock’s USD Institutional Digital Liquidity Fund (BUIDL) proved institutional demand for tokenized U.S. Treasuries on public chains, and international expansion—including tokenized European money market fund share classes over J.P. Morgan’s Kinexys rails and public Ethereum—has turned tokenized cash equivalents into universal onchain collateral.',
          'Corporate treasurers and prime desks no longer treat weekend settlement delays or trapped margin balances as inevitable friction. Yield-bearing tokenized money market shares flow peer-to-peer around the clock, collapsing idle capital drag across derivatives exchanges, repo desks, and cross-border treasury sweeps.'
        ],
        keyMetricOrTakeaway: 'Yield-bearing tokenized MMFs convert idle margin collateral into 24/7 programmable liquidity.'
      },
      {
        id: 'ds-03',
        number: 'Brief 03',
        title: 'UK Digital Securities Sandbox (DSS), Project Athena & Central-Bank-Money Synchronisation',
        subtitle: 'Analyzing the Bank of England and FCA’s 18-point roadmap to mid-2028 permanent rules.',
        paragraphs: [
          'London has anchored its competitive bid in statutory market-infrastructure reform. Extending the UK Digital Securities Sandbox through 2032 alongside Project Athena’s 18-point roadmap, HM Treasury, the Bank of England, and the FCA set a clear path toward a permanent tokenization regime by mid-2028, anchored by a sovereign Digital Gilt (DIGIT) issuance.',
          'The critical institutional breakthrough is the Bank of England’s Synchronisation Service, allowing tokenized wholesale securities trades to settle atomically against central bank reserves without requiring private stablecoin credit risk—giving London gilts and corporate debt a regulated PvP/DvP bridge.'
        ],
        keyMetricOrTakeaway: 'DSS extension to 2032 + BoE Synchronisation removes private-money settlement risk for wholesale gilts.'
      },
      {
        id: 'ds-04',
        number: 'Brief 04',
        title: 'European Convergence: MiCA, Swiss DLT Act Registers, Euroclear & Canton Interoperability',
        subtitle: 'How privacy-enabled cross-network rails link regulated European CSDs.',
        paragraphs: [
          'Across continental Europe, regulatory certainty rests on two pillars: MiCA harmonizing e-money tokens and digital-asset service providers across the EU, and Switzerland’s pioneering DLT Act providing ironclad legal recognition for natively digital uncertificated register securities (Wertrechte) in Zurich and Crypto Valley.',
          'In parallel, Euroclear and clearinghouses such as LCH have shifted from isolated proofs-of-concept into live cross-border tokenized collateral tests, while privacy-preserving interoperability networks like Canton allow competing banks, asset managers, and CSDs to settle multi-leg atomic workflows without broadcasting sensitive balance-sheet positions on a public mempool.'
        ],
        keyMetricOrTakeaway: 'Swiss DLT Act + MiCA + Canton privacy rails solve institutional confidentiality in cross-CSD settlement.'
      },
      {
        id: 'ds-05',
        number: 'Brief 05',
        title: 'The Verification & Quantum-Readiness Mandate for Tokenized Securities Infrastructure',
        subtitle: 'Why smart-contract formal verification, ZK privacy, and PQC custody converge on Wall Street.',
        paragraphs: [
          'Once trillions in sovereign bonds, money market funds, and structured credit settle via smart contracts and tokenized registers, formal correctness and cryptographic longevity become non-negotiable fiduciary duties. Legacy audit checklists cannot keep pace with composable collateral waterfalls, and BN254/ECDSA fragility creates multi-decade tail risk for long-dated tokenized bonds.',
          'The next wave of infrastructure winners pairs institutional DLT connectivity (DTC/Canton/DSS) with formally verified payout invariants (Lean/Z3) and post-quantum-ready custody—uniting the exact two worlds of Digital Securities Journal and Frontier Stack Journal.'
        ],
        keyMetricOrTakeaway: 'Long-dated tokenized bonds require formal waterfall verification and quantum-agile custody from day one.'
      }
    ]
  }
];

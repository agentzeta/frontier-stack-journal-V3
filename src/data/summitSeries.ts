export type CitySlug = 'london' | 'zurich' | 'st-moritz' | 'paris' | 'bengaluru';

export interface AgendaItem {
  time: string;
  title: string;
  detail: string;
}

export interface SummitLocationPage {
  slug: CitySlug;
  city: string;
  country: string;
  formatLabel: 'Summit' | 'Roundtable';
  isRoundtable: boolean;
  date: string;
  time: string;
  venue: string;
  capacity: string;
  themeTitle: string;
  overview: string;
  whoShouldAttend: string[];
  agenda: AgendaItem[];
  specialFormatNotes?: {
    premiseTitle: string;
    premiseBody: string;
    houseRules: string;
    sixQuestions: { topic: string; question: string }[];
    weekendItinerary: { day: string; schedule: string }[];
    roundtableAllocations: {
      tier: string;
      contribution: string;
      allocation: string;
    }[];
  };
}

export const SUMMIT_LOCATION_PAGES: SummitLocationPage[] = [
  {
    slug: 'london',
    city: 'London',
    country: 'United Kingdom',
    formatLabel: 'Summit',
    isRoundtable: false,
    date: 'Tuesday, 12 January 2027',
    time: '09:00 – 18:30 GMT (Partner Dinner 19:30 GMT)',
    venue: 'Westminster Institutional Club & Briefing Room',
    capacity: '120 Curated Delegates · Single-Track Summit',
    themeTitle: 'Epistemic Harnesses, AI Interpretability & UK Digital Securities Sandbox',
    overview:
      'Opening the 2027 global series, the London Summit pairs systems safety engineers working on formal epistemic harnesses and mechanistic interpretability with capital-markets architects implementing Project Athena and the Bank of England Synchronisation Service.',
    whoShouldAttend: [
      'Frontier AI safety, automated reasoning, and mechanistic interpretability researchers',
      'Compute & inference infrastructure architects and AI observability leads',
      'UK Digital Securities Sandbox, FCA/Bank of England market-structure observers',
      'Institutional digital-asset, macro, and deep-tech allocators'
    ],
    agenda: [
      {
        time: '09:00 – 09:45',
        title: 'Arrival, Breakfast & Issue No. 14 Print Folio Distribution',
        detail: 'Delegate accreditation and archival print distribution of Frontier Stack Journal.'
      },
      {
        time: '09:45 – 11:30',
        title: 'Session I · Epistemic Harnesses, Lean 4 Kernels & Blind Reviewers',
        detail: 'Primary technical briefings on multi-agent proof verification, saturation limits, and specification auditing.'
      },
      {
        time: '11:45 – 13:00',
        title: 'Session II · Mechanistic Interpretability & the Oversight Bottleneck',
        detail: 'When automated discovery outruns human approval latency—verification interfaces for real-world deployment.'
      },
      {
        time: '14:15 – 16:00',
        title: 'Session III · UK Digital Securities Sandbox, DIGIT & Central-Bank Synchronisation',
        detail: 'Atomic DvP settlement over wholesale reserves, verifiable collateral rules, and long-dated cryptographic agility.'
      },
      {
        time: '16:15 – 18:00',
        title: 'Working Breakouts & Open Systems Demonstrations',
        detail: 'Three concurrent practitioner rooms covering agent guardrails, formal spec linters, and institutional PQC readiness.'
      },
      {
        time: '18:00 – 18:30',
        title: 'Closing Synthesis · Transferring to Zurich & St. Moritz',
        detail: 'Delegate closing remarks followed by an invitation-only partner dinner at 19:30 GMT.'
      }
    ]
  },
  {
    slug: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    formatLabel: 'Summit',
    isRoundtable: false,
    date: 'Thursday, 14 January 2027',
    time: '09:00 – 18:30 CET (Lakefront Reception 18:30 CET)',
    venue: 'Zunfthaus & Lakefront Research Salon',
    capacity: '140 Curated Delegates · Single-Track Summit',
    themeTitle: 'Post-Quantum Cryptography, Zero-Knowledge Resilience & Swiss DLT Rails',
    overview:
      'Set at the intersection of ETH formal-verification scholarship and Switzerland’s regulated digital finance ecosystem, the Zurich Summit confronts the two-front cryptographic timeline: classical BN254 curve sieving today and distributed quantum attacks tomorrow.',
    whoShouldAttend: [
      'Zero-knowledge, STARK, FHE, and post-quantum cryptographers',
      'Smart-contract formal auditors and verifiable agent systems builders',
      'Swiss digital banks, HSM/MPC custodians, and institutional DLT product leads',
      'ETH formal methods researchers and systems security architects'
    ],
    agenda: [
      {
        time: '09:00 – 09:45',
        title: 'Registration, Coffee & Cryptographic Primer Packet',
        detail: 'Archival Issue No. 14 and the Frontier Stack Quantum Institutional Briefing.'
      },
      {
        time: '09:45 – 11:30',
        title: 'Session I · Classical Sieving, BN254 Exposure & Hash-Based STARK Migration',
        detail: 'Auditing pairing-curve fragility and upgrade engineering paths for Layer-2 rollups and privacy pools.'
      },
      {
        time: '11:45 – 13:00',
        title: 'Session II · Non-Entangled Distributed Quantum Attacks & L1 Governance',
        detail: 'Practical roadmaps toward BLS12-381, NIST ML-KEM/ML-DSA, Falcon-512, and execution-layer PQC.'
      },
      {
        time: '14:15 – 16:00',
        title: 'Session III · Formal Guardrails for Enterprise AI Agents & Financial Custody',
        detail: 'Replacing heuristic filters with formally verified spend-cap and custody signing invariants.'
      },
      {
        time: '16:15 – 18:30',
        title: 'Swiss DLT Act Interoperability Briefing & Lakefront Reception',
        detail: 'Cross-CSD tokenized register settlement and practitioner networking overlooking Lake Zurich.'
      }
    ]
  },
  {
    slug: 'st-moritz',
    city: 'St. Moritz',
    country: 'Switzerland',
    formatLabel: 'Roundtable',
    isRoundtable: true,
    date: '15–17 January 2027 (Main Roundtable: Saturday, 16 January 2027)',
    time: '10:00 – 18:00 CET (16 Jan Full-Day Session + Sponsor Dinner)',
    venue: 'Private Alpine Salon · St. Moritz (Chatham House / Non-Attribution)',
    capacity: 'Closed-Door Roundtable Only (No Public Audience)',
    themeTitle: 'Future Work — St Moritz 2027: Human Agency & the Political Economy of Machine Intelligence',
    overview:
      'Distinct from the four practitioner summits, St. Moritz operates strictly as a closed-door Roundtable under the Future Work mandate: examining how human agency, ownership, sovereign capital, and post-quantum security adapt when machine intelligence compresses cognitive labor and verification timelines.',
    whoShouldAttend: [
      'Family office principals, sovereign wealth leads, and institutional hedge-fund CIOs',
      'Frontier AI lab founders and compute/infrastructure architects',
      'Institutional economists, policy thinkers, and deep-tech general partners',
      'Senior protocol founders and cryptographic risk principals'
    ],
    agenda: [
      {
        time: '10:00 – 11:15',
        title: 'Movement I · Reality Before Rhetoric',
        detail: 'Establishing grounded capability trajectories, verification limits, compute timelines, and where labor and capital bottlenecks actually sit.'
      },
      {
        time: '11:15 – 12:45',
        title: 'Movement II · Ownership and the Dividend',
        detail: 'Examining machine-intelligence surpluses, broad prosperity, equity repricing, and sovereign capital protection under cryptographic shifts.'
      },
      {
        time: '14:00 – 16:00',
        title: 'Movement III · Purpose Without Compulsion',
        detail: 'Human agency, craft, scientific discovery, and civic institutions when routine cognitive labor ceases to be scarce.'
      },
      {
        time: '16:15 – 18:00',
        title: 'Movement IV · A Compact for the Transition',
        detail: 'Forging concrete commitments on liability, apprenticeship, public goods, and drafting the St. Moritz Decision Memorandum.'
      }
    ],
    specialFormatNotes: {
      premiseTitle: 'Roundtable Only — Strictly Not a Conference or Summit',
      premiseBody:
        'As frontier AI systems advance past narrow verification boundaries, institutions must prepare across prosperity, meaning, responsibility, capability, and transition choices rather than reacting piecemeal.',
      houseRules:
        'No keynotes. No product pitches. No panels performed for an audience. Conducted strictly under a non-attribution rule, concluding with a written Decision Memorandum recording agreements, disagreements, and evidence still required.',
      sixQuestions: [
        { topic: 'Prosperity', question: 'How is the dividend shared broadly through ownership and public institutions?' },
        { topic: 'Meaning', question: 'What anchors human agency and a worthwhile life when machine intelligence outperforms routine cognition?' },
        { topic: 'Institutions', question: 'Which civic, educational, and verification public goods must evolve immediately?' },
        { topic: 'Responsibility', question: 'Who holds legal and fiduciary liability across autonomous execution and infrastructure risk?' },
        { topic: 'Capability', question: 'How are junior-to-senior apprenticeships preserved if entry-level analytic tasks are automated?' },
        { topic: 'Transition', question: 'Which near-term policy and capital commitments remain robust across multiple timelines?' }
      ],
      weekendItinerary: [
        { day: 'Friday, 15 January 2027', schedule: 'Arrival in St. Moritz · Informal evening welcome drinks & intimate opening dinner.' },
        { day: 'Saturday, 16 January 2027', schedule: '10:00–18:00 CET Main Roundtable across Four Movements · Followed by the Private Sponsor Dinner.' },
        { day: 'Sunday, 17 January 2027', schedule: 'Morning Alpine skiing & informal closing briefing ahead of midday departures.' }
      ],
      roundtableAllocations: [
        {
          tier: 'Participant Seat',
          contribution: '$5,000',
          allocation: '1 seat at the Roundtable · 2 nights accommodation · Private Sponsor Dinner · Sunday alpine session'
        },
        {
          tier: 'Gold Sponsor',
          contribution: '$10,000',
          allocation: '2 seats at the Roundtable · 2 nights accommodation · Decision Memorandum attribution · Private dinner hosting'
        },
        {
          tier: 'Platinum Sponsor',
          contribution: '$15,000',
          allocation: '2 anchor seats · 2 nights accommodation · Movement stewardship · Dinner co-host · Print folio feature'
        }
      ]
    }
  },
  {
    slug: 'paris',
    city: 'Paris',
    country: 'France',
    formatLabel: 'Summit',
    isRoundtable: false,
    date: 'Thursday, 4 February 2027',
    time: '09:00 – 18:30 CET (Left Bank Salon 18:30 CET)',
    venue: 'Left Bank Research Forum, Paris',
    capacity: '120 Curated Delegates · Single-Track Summit',
    themeTitle: 'FHE, Quantum Photonics, Biological Reconstruction & MiCA/Canton Markets',
    overview:
      'Rooted in France’s world-class foundational mathematics, FHE engineering, quantum photonics, and bio-AI research clusters, the Paris Summit bridges formal European theory with encrypted compute and regulated cross-border financial settlement.',
    whoShouldAttend: [
      'Fully Homomorphic Encryption (FHE) & confidential compute systems engineers',
      'Neutral-atom, photonic, and cat-qubit fault-tolerant quantum researchers',
      'Computational biology & physics-constrained drug discovery scientists',
      'MiCA, Euroclear, Canton Network, and European institutional asset leads'
    ],
    agenda: [
      {
        time: '09:00 – 09:45',
        title: 'Arrival, Breakfast & European Edition Folio',
        detail: 'Distribution of Frontier Stack Journal Issue No. 14 and Tokenisation Institutional Briefing.'
      },
      {
        time: '09:45 – 11:30',
        title: 'Session I · Encrypted Inference, FHE & Post-Quantum Privacy',
        detail: 'Scaling FHE circuits and post-quantum zero-knowledge primitives for sensitive AI and financial workflows.'
      },
      {
        time: '11:45 – 13:00',
        title: 'Session II · Fault-Tolerant Quantum Architectures & Classical Dequantization',
        detail: 'Where photonic and cat-qubit systems win versus tightened classical tensor-network bounds.'
      },
      {
        time: '14:15 – 16:00',
        title: 'Session III · Solving the Cell Biology Reconstruction & Synthesis Walls',
        detail: 'Formal flux constraints, active spatial assays, and synthesis-aware generative chemistry.'
      },
      {
        time: '16:15 – 18:30',
        title: 'Euroclear, MiCA & Privacy-Preserving CSD Interoperability · Closing Salon',
        detail: 'Atomic institutional settlement over Canton-style confidential rails followed by the Left Bank salon.'
      }
    ]
  },
  {
    slug: 'bengaluru',
    city: 'Bengaluru',
    country: 'India',
    formatLabel: 'Summit',
    isRoundtable: false,
    date: 'Thursday, 18 February 2027',
    time: '09:30 – 18:30 IST (Architects Mixer 18:30 IST)',
    venue: 'Bengaluru Architectural Campus Forum',
    capacity: '180 Curated Builders & Architects · Single-Track Summit',
    themeTitle: 'Formal Silicon Verification, Inference Optimization & Proof-Carrying Infrastructure',
    overview:
      'Closing the five-city winter calendar in the world’s highest-density silicon verification and systems-engineering hub, the Bengaluru Summit focuses directly on deterministic hardware assurance, inference packing bounds, and global ZK/agent infrastructure.',
    whoShouldAttend: [
      'Formal RTL verification leads, EDA architects, and RISC-V / custom AI silicon teams',
      'LLM inference engineers optimizing quantization, KV-cache, and memory packing',
      'Zero-knowledge (Plonky3/STARK) engineers and verifiable cloud infrastructure builders',
      'Global GCC AI engineering heads and deep-tech founders'
    ],
    agenda: [
      {
        time: '09:30 – 10:15',
        title: 'Check-In, Filter Coffee & Issue No. 14 Print Release',
        detail: 'Accreditation and distribution of print editions to delegates and visiting founders.'
      },
      {
        time: '10:15 – 12:00',
        title: 'Session I · Formal RTL Proof Synthesis & Compute Deflation Timelines',
        detail: 'How automated SystemVerilog/Lean verification compresses chip design bugs while fab physics paces raw compute supply.'
      },
      {
        time: '12:15 – 13:30',
        title: 'Session II · Coding Bounds, Inference Compression & Hardware-Oracle Search',
        detail: 'Pairing evolutionary discovery engines with deterministic C++/CUDA latency and correctness oracles.'
      },
      {
        time: '14:30 – 16:15',
        title: 'Session III · Proof-Carrying Autonomous Agents & Enterprise Guardrails',
        detail: 'Deterministic policy compilers gating production APIs, treasury execution, and multi-step tool use.'
      },
      {
        time: '16:30 – 18:30',
        title: 'Plonky3 / STARK Systems Clinic & Architects Mixer',
        detail: 'Deep technical benchmarks on post-BN254 prover latency followed by evening builders reception.'
      }
    ]
  }
];

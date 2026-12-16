export function EditorialDiagram() {
  return (
    <figure className="border border-stone-300 bg-[#F4F0E8] p-5">
      <svg
        viewBox="0 0 640 310"
        className="w-full h-auto"
        role="img"
        aria-label="Diagram comparing the Shared Kernel Graph and the Bridge-and-Oracle Transposition Loop"
      >
        {/* Subtle background grid lines */}
        <line x1="320" y1="16" x2="320" y2="294" stroke="#D6CEBE" strokeWidth="1" strokeDasharray="3 3" />

        {/* Left Panel: Shared Kernel Leverage */}
        <text x="20" y="28" fill="#57534E" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
          A. SHARED KERNEL LEVERAGE
        </text>

        <rect x="44" y="48" width="232" height="44" fill="#FBF9F5" stroke="#1E3A8A" strokeWidth="1.5" />
        <text x="160" y="67" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="600" fontFamily="Source Serif 4, serif">
          Single Unifying Definition (abc)
        </text>
        <text x="160" y="83" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Shared constant: 2^2^2^(12n+90)
        </text>

        {/* Fan-out lines */}
        <line x1="160" y1="92" x2="72" y2="132" stroke="#1C1917" strokeWidth="1.1" />
        <line x1="160" y1="92" x2="160" y2="132" stroke="#1C1917" strokeWidth="1.1" />
        <line x1="160" y1="92" x2="248" y2="132" stroke="#1C1917" strokeWidth="1.1" />

        <rect x="24" y="132" width="88" height="36" fill="#FBF9F5" stroke="#A8A29E" strokeWidth="1" />
        <text x="68" y="154" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontFamily="Source Serif 4, serif">
          Mordell Files
        </text>

        <rect x="120" y="132" width="80" height="36" fill="#FBF9F5" stroke="#A8A29E" strokeWidth="1" />
        <text x="160" y="154" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontFamily="Source Serif 4, serif">
          Skolem File
        </text>

        <rect x="208" y="132" width="88" height="36" fill="#FBF9F5" stroke="#A8A29E" strokeWidth="1" />
        <text x="252" y="154" textAnchor="middle" fill="#1C1917" fontSize="10.5" fontFamily="Source Serif 4, serif">
          Szpiro / Erdős
        </text>

        <line x1="160" y1="168" x2="160" y2="196" stroke="#1E3A8A" strokeWidth="1.2" />
        <rect x="34" y="196" width="252" height="58" fill="#EBE6DF" stroke="#78716C" strokeWidth="1" />
        <text x="160" y="218" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="600" fontFamily="Source Serif 4, serif">
          Lean Kernel Verifies Step-by-Step
        </text>
        <text x="160" y="236" textAnchor="middle" fill="#44403C" fontSize="9.5" fontFamily="Source Serif 4, serif">
          No human grading ceiling; verified artifacts
        </text>
        <text x="160" y="248" textAnchor="middle" fill="#44403C" fontSize="9.5" fontFamily="Source Serif 4, serif">
          compound into training &amp; retrieval substrate
        </text>

        {/* Right Panel: Bridge & Oracle Transposition */}
        <text x="342" y="28" fill="#57534E" fontSize="10" fontFamily="IBM Plex Mono, monospace" letterSpacing="1.2">
          B. TRANSPOSITION TO UNVERIFIABLE DOMAINS
        </text>

        <rect x="346" y="48" width="272" height="44" fill="#FBF9F5" stroke="#A8A29E" strokeWidth="1" />
        <text x="482" y="67" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="600" fontFamily="Source Serif 4, serif">
          Unverifiable Empirical Domain
        </text>
        <text x="482" y="83" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="Source Serif 4, serif">
          Materials synthesis · Agents · Freight · Markets
        </text>

        <line x1="482" y1="92" x2="482" y2="114" stroke="#1C1917" strokeWidth="1.2" />

        <rect x="346" y="114" width="272" height="54" fill="#FBF9F5" stroke="#1E3A8A" strokeWidth="1.5" />
        <text x="482" y="134" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="600" fontFamily="Source Serif 4, serif">
          1. Formalizable Core (The Bridge)
        </text>
        <text x="482" y="151" textAnchor="middle" fill="#44403C" fontSize="9.5" fontFamily="Source Serif 4, serif">
          Symmetries · Conservation · Dual Bounds · RBAC
        </text>

        <line x1="482" y1="168" x2="482" y2="192" stroke="#1C1917" strokeWidth="1.2" />

        <rect x="346" y="192" width="272" height="62" fill="#EBE6DF" stroke="#78716C" strokeWidth="1" />
        <text x="482" y="213" textAnchor="middle" fill="#1C1917" fontSize="11" fontWeight="600" fontFamily="Source Serif 4, serif">
          2. Empirical Oracle (Where Rents Settle)
        </text>
        <text x="482" y="230" textAnchor="middle" fill="#44403C" fontSize="9.5" fontFamily="Source Serif 4, serif">
          Deposition &amp; synthesis rigs · Fab wafers · Live telemetry
        </text>
        <text x="482" y="244" textAnchor="middle" fill="#1E3A8A" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
          Only kernel-certified proposals hit the oracle
        </text>

        {/* Bottom Caption bar inside SVG */}
        <text x="20" y="292" fill="#78716C" fontSize="9.5" fontFamily="Source Serif 4, serif" fontStyle="italic">
          Architecture model: Formal kernels compress search space; physical &amp; contractual oracles capture durable value.
        </text>
      </svg>
      <figcaption className="mt-3 border-t border-stone-300/70 pt-2.5 text-xs font-serif italic text-stone-600">
        Fig. 1 — Whole-system view: separating reusable formal definitions from the physical or operational bottleneck that monetizes them.
      </figcaption>
    </figure>
  );
}

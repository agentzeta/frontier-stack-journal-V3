import { useState } from 'react';
import { ArrowDownRight, Download, Check } from 'lucide-react';
import { Header } from './components/Header';
import { EditorialDiagram } from './components/EditorialDiagram';
import { DispatchesSection } from './components/DispatchesSection';
import { BriefingsSection } from './components/BriefingsSection';
import { DomainMatrixSection } from './components/DomainMatrixSection';
import { OpportunitiesSection } from './components/OpportunitiesSection';
import { TranspositionSection } from './components/TranspositionSection';
import { RoundtablesSection } from './components/RoundtablesSection';
import { SummitSection } from './components/SummitSection';
import { EngagementSection } from './components/EngagementSection';
import { DOMAIN_MATRIX } from './data/domainMatrix';
import { buildFullIssueMarkdown, downloadTextFile } from './utils/exportMarkdown';

const THESIS_PILLARS = [
  {
    index: '01',
    title: 'Epistemic Harnesses & Verifiability',
    body: 'Blind failure-mode reviewers (arXiv:2608.13637) and continuous verifiability carry AI into mechanistic interpretability—leaving human approval latency as the binding constraint.'
  },
  {
    index: '02',
    title: 'Silicon Verification vs. Fab Scarcity',
    body: 'Formal RTL verification ships fastest at SNPS, CDNS, and AMZN, yet wafers, packaging, and power delay raw compute deflation.'
  },
  {
    index: '03',
    title: 'Synthesis & Biology Walls',
    body: 'Materials hit wet-lab synthesis limits while cell biology hits dynamic causal reconstruction—anchoring durable rents in assays and equipment.'
  },
  {
    index: '04',
    title: 'Distributed Quantum & PQC Capital',
    body: 'BN254 classical sieving (~68 bits), Gidney’s distributed ECC speedup (arXiv:2612.13694), and NSF Quantum+X ($33M) force rapid STARK and PQC migration.'
  }
];

export default function App() {
  const [exportedRecently, setExportedRecently] = useState(false);

  const handleExportIssue = () => {
    const md = buildFullIssueMarkdown();
    downloadTextFile('frontier-stack-journal-issue-14.md', md);
    setExportedRecently(true);
    setTimeout(() => setExportedRecently(false), 2500);
  };

  if (window.location.pathname.replace(/\/$/, "").endsWith("/roundtables")) return <div className="min-h-screen bg-[#f5f4f8]"><header className="border-b border-stone-300 bg-white"><div className="mx-auto max-w-6xl px-6 py-5 flex flex-wrap gap-5 justify-between"><a href={import.meta.env.BASE_URL} className="font-display text-2xl font-semibold text-[#22243c]">Frontier Stack Journal</a><nav className="flex gap-4 text-sm"><a href={import.meta.env.BASE_URL+"#briefings"}>Briefings</a><a href={import.meta.env.BASE_URL+"#summit"}>Summits</a><a href="https://ai-academy-v6-wheat.vercel.app/store">Executive Bench</a></nav></div></header><main><RoundtablesSection standalone/></main></div>;
  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-stone-900">
      <Header />

      <main>
        {/* Hero Masthead & Whole-System Synthesis */}
        <section className="border-b border-stone-300/80 pt-12 pb-14">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
                Frontier Stack Journal · Issue No. 14 · December 2026
              </p>
              <button
                type="button"
                onClick={handleExportIssue}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1E3A8A] hover:underline cursor-pointer"
              >
                {exportedRecently ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Issue Saved (.md)</span>
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Full Issue (.md)</span>
                  </>
                )}
              </button>
            </div>

            <h1 className="mt-4 max-w-4xl font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-stone-950 text-balance">
              Beyond the Riemann Kernel: Formal Harnesses, Jagged ASI, and Post-Quantum Capital
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-600">
              Four flagship dispatches and two institutional research briefings examining the late-2026 Lean 4 inflection point, epistemic RSI harnesses, mechanistic interpretability, the materials synthesis and cell biology reconstruction walls, distributed quantum cryptanalysis, and tokenised capital markets.
            </p>

            {/* 2-Column Visual Exhibits Split */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <EditorialDiagram />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between border border-stone-300 bg-[#F4F0E8] p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-300/70">
                    <span className="text-xs font-mono uppercase tracking-wider text-stone-600">
                      Fig. 2 · Eight-Domain Transmission Summary
                    </span>
                    <a
                      href="#matrix"
                      className="inline-flex items-center gap-1 text-xs font-mono text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Full Analysis</span>
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-3 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[11.5px] leading-snug">
                      <thead>
                        <tr className="border-b border-stone-300 text-[10px] font-mono uppercase tracking-wider text-stone-500">
                          <th className="py-1.5 pr-2 font-medium">Domain</th>
                          <th className="py-1.5 px-2 font-medium">Speed</th>
                          <th className="py-1.5 pl-2 font-medium">Value Settles</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-300/60">
                        {DOMAIN_MATRIX.map((row) => (
                          <tr key={row.id}>
                            <td className="py-1.5 pr-2 font-medium text-stone-900">
                              {row.domain}
                            </td>
                            <td className="py-1.5 px-2 font-mono text-[10.5px] text-stone-600 whitespace-nowrap tabular-nums">
                              {row.channelSpeedLabel.split(',')[0]}
                            </td>
                            <td className="py-1.5 pl-2 text-stone-700">
                              {row.whereValueSettles}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-3 border-t border-stone-300/70 pt-2.5 text-xs font-serif italic text-stone-600">
                  Recreated digest of all eight formalizable markets; select any domain in the Domain Matrix section below to inspect its bottleneck and builder wedge.
                </p>
              </div>
            </div>

            {/* 4-Column Whole-System Thesis Strip */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-300 bg-[#FBF9F5] divide-y sm:divide-y-0 sm:divide-x divide-stone-300">
              {THESIS_PILLARS.map((pillar) => (
                <div key={pillar.index} className="p-6">
                  <p className="text-xs font-mono text-[#1E3A8A] tabular-nums">
                    Thesis {pillar.index}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-stone-900">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DispatchesSection />
        <BriefingsSection />
        <DomainMatrixSection />
        <OpportunitiesSection />
        <TranspositionSection />
        <RoundtablesSection />
        <SummitSection />
        <EngagementSection />
      </main>

      <footer className="border-t border-stone-300 bg-[#FBF9F5] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between text-xs text-stone-500">
          <div>
            <p className="font-mono text-stone-700">
              Frontier Stack Journal · Issue No. 14 · December 2026
            </p>
            <p className="mt-1 font-mono">
              Editorial, Speaker &amp; Sponsorship Desk:{' '}
              <a
                href="mailto:Frontierstack@proton.me"
                className="text-[#1E3A8A] hover:underline"
              >
                Frontierstack@proton.me
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#dispatches" className="hover:text-stone-900">
              Dispatches
            </a>
            <a href="#briefings" className="hover:text-stone-900">
              Briefings
            </a>
            <a href="#matrix" className="hover:text-stone-900">
              Domain Matrix
            </a>
            <a href="#opportunities" className="hover:text-stone-900">
              Opportunities
            </a>
            <a href="#summit" className="hover:text-stone-900">
              Summits
            </a>
            <a href="#newsletter" className="hover:text-stone-900">
              Subscribe
            </a>
            <a href="#eoi-forms" className="hover:text-stone-900">
              Speaker / Sponsor EOI
            </a>
            <button
              type="button"
              onClick={handleExportIssue}
              className="font-mono text-[#1E3A8A] hover:underline cursor-pointer"
            >
              Download Issue (.md)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

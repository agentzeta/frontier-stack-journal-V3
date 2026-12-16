import { useState } from 'react';
import { Copy, Check, Download, Mail } from 'lucide-react';
import { INSTITUTIONAL_BRIEFINGS } from '../data/briefings';
import { downloadTextFile } from '../utils/exportMarkdown';

export function BriefingsSection() {
  const [activeId, setActiveId] = useState<string>(INSTITUTIONAL_BRIEFINGS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeBriefing =
    INSTITUTIONAL_BRIEFINGS.find((b) => b.id === activeId) ??
    INSTITUTIONAL_BRIEFINGS[0];

  const briefingToMarkdown = () => {
    const lines = [
      `# ${activeBriefing.publication}`,
      `## ${activeBriefing.title}`,
      `_${activeBriefing.subtitle}_`,
      '',
      activeBriefing.editionMeta,
      '',
      `**Executive Thesis:** ${activeBriefing.executiveThesis}`,
      '',
      '---',
      ''
    ];
    for (const art of activeBriefing.articles) {
      lines.push(`### ${art.number}: ${art.title}`);
      lines.push(`*${art.subtitle}*`, '');
      for (const p of art.paragraphs) {
        lines.push(p, '');
      }
      lines.push(`**Key Metric / Takeaway:** ${art.keyMetricOrTakeaway}`, '', '---', '');
    }
    lines.push('Institutional desk & reprint inquiries: Frontierstack@proton.me');
    return lines.join('\n');
  };

  const handleCopy = async () => {
    const md = briefingToMarkdown();
    try {
      await navigator.clipboard.writeText(md);
      setCopiedId(activeBriefing.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      downloadTextFile(`${activeBriefing.id}.md`, md);
    }
  };

  const handleDownload = () => {
    downloadTextFile(`${activeBriefing.id}.md`, briefingToMarkdown());
  };

  return (
    <section id="briefings" className="border-b border-stone-300/80 bg-[#F4F0E8]/45 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-stone-300 pb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
              Institutional Research Editions · Five Articles Each
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
              Institutional Briefings
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Two complete five-part institutional research volumes: Frontier Stack Quantum Computing and Digital Securities Journal on Tokenisation &amp; Onchain Capital Markets.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select Institutional Briefing volume"
            className="flex flex-wrap items-center gap-1.5 bg-[#E9E4D8] p-1 border border-stone-300/70"
          >
            {INSTITUTIONAL_BRIEFINGS.map((item) => {
              const active = item.id === activeBriefing.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {item.publication.split('—')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Briefing Masthead + Actions */}
        <div className="mt-8 border border-stone-300 bg-[#FBF9F5] p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A]">
                {activeBriefing.publication} · {activeBriefing.editionMeta}
              </p>
              <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold text-stone-900 text-balance">
                {activeBriefing.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
                {activeBriefing.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-stone-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === activeBriefing.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    <span>Copied Briefing</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Briefing (.md)</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 border border-stone-900 bg-stone-900 px-3 py-1.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download .md</span>
              </button>
            </div>
          </div>

          <div className="mt-5 border-b border-stone-200 pb-5">
            <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
              Executive Thesis
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-800 font-medium">
              {activeBriefing.executiveThesis}
            </p>
          </div>

          {/* 5 Full Researched Brief Articles */}
          <div className="mt-6 divide-y divide-stone-200">
            {activeBriefing.articles.map((art) => (
              <article key={art.id} className="py-6 first:pt-2 last:pb-2">
                <p className="text-xs font-mono text-[#1E3A8A]">
                  {art.number} · {art.subtitle}
                </p>
                <h4 className="mt-1 font-display text-2xl font-semibold text-stone-900">
                  {art.title}
                </h4>
                <div className="mt-3 space-y-3 text-sm leading-[1.75] text-stone-700 max-w-4xl">
                  {art.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <p className="mt-3 text-xs font-mono text-stone-600">
                  Desk Takeaway: {art.keyMetricOrTakeaway}
                </p>
              </article>
            ))}
          </div>

          {/* Reader & Institutional Edition Inquiries */}
          <div className="mt-8 border border-stone-300 bg-[#F4F0E8] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                Institutional Subscriptions &amp; Print Folios
              </p>
              <p className="mt-1 text-sm text-stone-700">
                Print volumes and multi-seat institutional subscriptions for both Q1 2027 briefings are available upon request.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#newsletter"
                className="border border-stone-900 bg-stone-900 px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] transition-colors whitespace-nowrap"
              >
                Subscribe to Editions
              </a>
              <a
                href="mailto:Frontierstack@proton.me?subject=Institutional%20Briefing%20Inquiry"
                className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-stone-900 hover:border-stone-900 transition-colors whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Frontierstack@proton.me</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

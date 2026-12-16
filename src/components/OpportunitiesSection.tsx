import { useEffect, useState } from 'react';
import { RefreshCw, ArrowUpRight, Copy, Check } from 'lucide-react';
import { OPPORTUNITIES, OpportunityCategory, OpportunityItem } from '../data/opportunities';

type OpportunityFilter = 'all' | 'live' | OpportunityCategory;

const CATEGORY_LABELS: Record<OpportunityCategory, string> = {
  build: 'Build & Infrastructure',
  grants: 'Grant / Fellowship',
  hackathons: 'Benchmark / Hackathon',
  leadership: 'Editorial & Speaking Call'
};

interface LiveFeedResponse {
  lastScrapedAt: string | null;
  lastError: string | null;
  sourcesScanned: string[];
  items: Array<{
    id: string;
    category: OpportunityCategory;
    title: string;
    sponsorOrMarket: string;
    horizonOrScale: string;
    fitNote: string;
    summary: string;
    sourceUrl: string;
    sourceLabel: string;
    discoveredAt: string;
  }>;
}

export function OpportunitiesSection() {
  const [activeCategory, setActiveCategory] = useState<OpportunityFilter>('all');
  const [liveItems, setLiveItems] = useState<OpportunityItem[]>([]);
  const [lastScrapedAt, setLastScrapedAt] = useState<string | null>(null);
  const [sourcesScanned, setSourcesScanned] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanNotice, setScanNotice] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const mapLiveItems = (rawItems: LiveFeedResponse['items']): OpportunityItem[] =>
    (rawItems || []).map((item) => ({
      id: item.id,
      category: item.category || 'grants',
      title: item.title,
      sponsorOrMarket: item.sponsorOrMarket,
      horizonOrScale: item.horizonOrScale,
      eligibilityOrFocus: item.fitNote,
      summary: item.summary,
      sourceUrl: item.sourceUrl,
      sourceLabel: item.sourceLabel,
      isLiveScraped: true
    }));

  useEffect(() => {
    let active = true;
    fetch('/api/opportunities')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveFeedResponse | null) => {
        if (!active || !data) return;
        setLiveItems(mapLiveItems(data.items));
        setLastScrapedAt(data.lastScrapedAt);
        setSourcesScanned(data.sourcesScanned || []);
      })
      .catch(() => {
        // Keep curated opportunities if API is unavailable during offline static build
      });
    return () => {
      active = false;
    };
  }, []);

  const handleScanLiveSources = async () => {
    setIsScanning(true);
    setScanNotice(null);
    try {
      const res = await fetch('/api/opportunities/scrape', { method: 'POST' });
      if (!res.ok) throw new Error('Scan request failed');
      const data = (await res.json()) as LiveFeedResponse & { addedCount?: number };
      const mapped = mapLiveItems(data.items);
      setLiveItems(mapped);
      setLastScrapedAt(data.lastScrapedAt);
      setSourcesScanned(data.sourcesScanned || []);
      const count = mapped.length;
      setScanNotice(
        `Scanned ${data.sourcesScanned?.length || 3} live sources (${count} live discoveries indexed).`
      );
    } catch {
      setScanNotice('Live feed unavailable right now; displaying curated directory.');
    } finally {
      setIsScanning(false);
    }
  };

  const combinedItems = [...liveItems, ...OPPORTUNITIES];

  const visibleItems =
    activeCategory === 'all'
      ? combinedItems
      : activeCategory === 'live'
        ? liveItems
        : combinedItems.filter((o) => o.category === activeCategory);

  const handleCopyItem = async (item: OpportunityItem) => {
    const text = [
      `# ${item.title}`,
      `${CATEGORY_LABELS[item.category]} · ${item.sponsorOrMarket} · ${item.horizonOrScale}`,
      item.eligibilityOrFocus,
      '',
      item.summary,
      item.sourceUrl ? `Source: ${item.sourceUrl}` : item.linkHint ? `Reference: ${item.linkHint}` : ''
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const tabs: { id: OpportunityFilter; label: string }[] = [
    { id: 'all', label: `All (${combinedItems.length})` },
    { id: 'live', label: `Live Discoveries (${liveItems.length})` },
    { id: 'grants', label: 'Grants & Prizes' },
    { id: 'hackathons', label: 'Benchmarks' },
    { id: 'build', label: 'Open Builds' },
    { id: 'leadership', label: 'Editorial & Speaking' }
  ];

  const formattedUpdated = lastScrapedAt
    ? new Date(lastScrapedAt).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : 'Awaiting initial scan';

  return (
    <section id="opportunities" className="border-b border-stone-300/80 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-b border-stone-300 pb-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
                Curated Index &amp; Continuous Live Feed
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
                Opportunities
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
                Open grants, verification benchmarks, cryptographic research challenges, and open-source calls across formal AI, quantum security, and digital science—continuously updated via live arXiv, GitHub, and NSF feeds.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={handleScanLiveSources}
                disabled={isScanning}
                className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#1E3A8A] hover:border-[#1E3A8A] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isScanning ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isScanning ? 'Scanning Live Sources...' : 'Refresh Live Opportunities'}</span>
              </button>
              <p className="text-[11px] font-mono text-stone-500 tabular-nums">
                Last feed scan: {formattedUpdated}
                {sourcesScanned.length > 0 ? ` · ${sourcesScanned.length} sources verified` : ''}
              </p>
            </div>
          </div>

          {scanNotice && (
            <p className="border border-stone-300 bg-[#F4F0E8] px-4 py-2.5 text-xs font-mono text-[#1E3A8A]">
              {scanNotice}
            </p>
          )}

          <div
            role="tablist"
            aria-label="Filter opportunities by category"
            className="flex flex-wrap items-center gap-1 bg-[#EFECE4] p-1 border border-stone-300/70 self-start"
          >
            {tabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleItems.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col justify-between border border-stone-300 bg-[#FBF9F5] p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-mono text-stone-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}.{' '}
                    {item.isLiveScraped && item.sourceLabel
                      ? `Live Feed (${item.sourceLabel})`
                      : CATEGORY_LABELS[item.category]}{' '}
                    · {item.sponsorOrMarket}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyItem(item)}
                    className="inline-flex items-center gap-1 text-xs font-mono text-stone-600 hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    aria-label={`Copy details for ${item.title}`}
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                        <span className="text-[#1E3A8A]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-stone-900">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs text-[#1E3A8A] font-medium">
                  {item.horizonOrScale} · {item.eligibilityOrFocus}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-stone-700">
                  {item.summary}
                </p>
              </div>

              {(item.sourceUrl || item.linkHint) && (
                <div className="mt-5 border-t border-stone-200 pt-3 flex items-center justify-between gap-3 text-xs font-mono text-stone-500">
                  <span className="truncate">
                    {item.linkHint ? `Reference: ${item.linkHint}` : item.sourceLabel}
                  </span>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Open Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}

          {visibleItems.length === 0 && (
            <div className="md:col-span-2 border border-stone-300 bg-[#F4F0E8] p-8 text-center text-sm text-stone-600">
              No live entries indexed in this view yet. Select “Refresh Live Opportunities” above to pull the latest arXiv, GitHub, and NSF solicitations.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

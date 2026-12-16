import { useState } from 'react';
import { DOMAIN_MATRIX, ChannelSpeed } from '../data/domainMatrix';

type FilterMode = 'all' | ChannelSpeed;

export function DomainMatrixSection() {
  const [speedFilter, setSpeedFilter] = useState<FilterMode>('all');
  const [selectedId, setSelectedId] = useState<string>(DOMAIN_MATRIX[0].id);

  const filteredRows =
    speedFilter === 'all'
      ? DOMAIN_MATRIX
      : DOMAIN_MATRIX.filter((row) => row.speedBucket === speedFilter);

  const activeRow =
    filteredRows.find((r) => r.id === selectedId) ?? filteredRows[0] ?? DOMAIN_MATRIX[0];

  return (
    <section id="matrix" className="border-b border-stone-300/80 bg-[#F4F0E8]/55 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-stone-300 pb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
              Eight-Domain Capital &amp; Verification Map
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
              Domain Transmission Matrix
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Select any row across the eight domains to inspect where mathematical binding hits physical constraints and where an independent product wedge opens.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter domains by transmission channel speed"
            className="flex flex-wrap items-center gap-1 bg-[#E9E4D8] p-1 border border-stone-300/70"
          >
            {(
              [
                { id: 'all', label: 'All (8)' },
                { id: 'fast', label: 'Fast Channel' },
                { id: 'medium', label: 'Medium Channel' },
                { id: 'slow', label: 'Slow Channel' }
              ] as const
            ).map((tab) => {
              const active = speedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSpeedFilter(tab.id);
                    const nextList =
                      tab.id === 'all'
                        ? DOMAIN_MATRIX
                        : DOMAIN_MATRIX.filter((r) => r.speedBucket === tab.id);
                    if (nextList.length > 0 && !nextList.some((r) => r.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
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

        {/* Broadsheet Table */}
        <div className="mt-8 overflow-x-auto border border-stone-300 bg-[#FBF9F5]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-300 bg-[#F2EDE3] text-[11px] font-mono uppercase tracking-wider text-stone-600">
                <th className="py-3.5 px-4 font-medium">Domain</th>
                <th className="py-3.5 px-4 font-medium">Formalizable Mechanism</th>
                <th className="py-3.5 px-4 font-medium">Transmission Speed</th>
                <th className="py-3.5 px-4 font-medium">Where Value Settles</th>
                <th className="py-3.5 px-4 font-medium">Falsifiable Observable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filteredRows.map((row) => {
                const isSelected = row.id === activeRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(row.id);
                      }
                    }}
                    tabIndex={0}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#EBF0F7]/70 text-stone-950'
                        : 'hover:bg-[#F4F0E8] text-stone-800'
                    }`}
                  >
                    <td className="py-4 px-4 align-top font-medium text-stone-900">
                      <span className={isSelected ? 'text-[#1E3A8A] font-semibold' : ''}>
                        {row.domain}
                      </span>{' '}
                      <sup className="font-mono text-[10px] text-stone-500 tabular-nums">
                        {row.citations}
                      </sup>
                    </td>
                    <td className="py-4 px-4 align-top text-stone-700 leading-relaxed">
                      {row.whyMathBinds}
                    </td>
                    <td className="py-4 px-4 align-top font-mono text-xs text-stone-700 whitespace-nowrap tabular-nums">
                      {row.channelSpeedLabel}
                    </td>
                    <td className="py-4 px-4 align-top text-stone-800 leading-relaxed">
                      {row.whereValueSettles}
                    </td>
                    <td className="py-4 px-4 align-top text-stone-700 leading-relaxed">
                      {row.theObservable}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Row Critique & Builder Wedge Panel */}
        <div className="mt-6 border border-stone-300 bg-[#FBF9F5] p-6 md:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                Domain Assessment · {activeRow.channelSpeedLabel}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-stone-900">
                {activeRow.domain}
              </h3>
            </div>
            <p className="text-xs font-mono text-stone-500 tabular-nums">
              Observable Trigger: {activeRow.theObservable}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500">
                01. Capital &amp; Risk Conclusion
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-800">
                {activeRow.thesisVerdict}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500">
                02. Physical or Institutional Bottleneck
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-800">
                {activeRow.hiddenBottleneck}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-stone-500">
                03. Independent Product Wedge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-stone-800">
                {activeRow.builderWedge}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

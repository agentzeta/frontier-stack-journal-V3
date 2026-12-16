import { useState } from 'react';
import { Copy, Check, ArrowRight } from 'lucide-react';
import {
  TRANSPOSITION_PRESETS,
  ARCHETYPE_TEMPLATES,
  ArchetypeId
} from '../data/transposition';

export function TranspositionSection() {
  const [mode, setMode] = useState<'presets' | 'custom'>('presets');
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    TRANSPOSITION_PRESETS[0].id
  );
  const [customDomain, setCustomDomain] = useState<string>(
    'Autonomous clinical trial dose-escalation protocol'
  );
  const [customConstraint, setCustomConstraint] = useState<string>(
    'Maximum tolerated cumulative toxicity, protocol eligibility criteria, and randomization balance'
  );
  const [customArchetype, setCustomArchetype] =
    useState<ArchetypeId>('state-machine');
  const [copied, setCopied] = useState<boolean>(false);

  const preset =
    TRANSPOSITION_PRESETS.find((p) => p.id === selectedPresetId) ??
    TRANSPOSITION_PRESETS[0];

  const activeTemplate = ARCHETYPE_TEMPLATES[customArchetype];

  const activeBlueprint =
    mode === 'presets'
      ? {
          title: preset.domainName,
          archetype: preset.archetypeLabel,
          unverifiableShell: preset.unverifiableShell,
          formalizableCore: preset.formalizableCore,
          empiricalOracle: preset.empiricalOracle,
          kernelLanguage: preset.kernelLanguage,
          whereValueSettles: preset.whereValueSettles,
          productWedge: preset.productWedge,
          firstObservable: preset.firstObservable
        }
      : {
          title: customDomain.trim() || 'Untitled Empirical Domain',
          archetype: activeTemplate.label,
          unverifiableShell:
            'Real-world stochastic edge cases, human judgment calls, and noisy measurement conditions outside the formal spec.',
          formalizableCore: `${customConstraint.trim() || 'Core structural invariants'} — ${activeTemplate.formalCoreGuide}`,
          empiricalOracle: activeTemplate.oracleGuide,
          kernelLanguage: activeTemplate.kernelStack,
          whereValueSettles: activeTemplate.captureRule,
          productWedge: `Proof-Carrying Gate for ${customDomain.trim() || 'this workflow'}: compiles critical boundaries into kernel-checked invariants before triggering the empirical oracle.`,
          firstObservable:
            'First customer or standards body replaces manual post-hoc sampling with pre-execution invariant certificates.'
        };

  const handleCopyBlueprint = async () => {
    const md = [
      `# Transposition Blueprint: ${activeBlueprint.title}`,
      `Archetype: ${activeBlueprint.archetype}`,
      `Kernel Stack: ${activeBlueprint.kernelLanguage}`,
      '',
      `1. **Unverifiable Shell:** ${activeBlueprint.unverifiableShell}`,
      `2. **Formalizable Core (Bridge):** ${activeBlueprint.formalizableCore}`,
      `3. **Empirical Oracle:** ${activeBlueprint.empiricalOracle}`,
      `4. **Where Value Settles:** ${activeBlueprint.whereValueSettles}`,
      `5. **Product Wedge:** ${activeBlueprint.productWedge}`,
      `6. **First Observable:** ${activeBlueprint.firstObservable}`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="transposition" className="bg-[#F4F0E8]/60 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-stone-300 pb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
              Bridge &amp; Oracle Workbench
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
              Unverifiable-to-Formal Transposition Mapper
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
              Cleave any messy real-world domain—including whole-cell biology, materials synthesis, and autonomous agents—into its formalizable invariant core and its falsifying empirical oracle.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose preset or custom transposition builder"
            className="flex items-center gap-1 bg-[#E9E4D8] p-1 border border-stone-300/70"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'presets'}
              onClick={() => setMode('presets')}
              className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === 'presets'
                  ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              7 Domain Blueprints
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'custom'}
              onClick={() => setMode('custom')}
              className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === 'custom'
                  ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              Custom Domain Mapper
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Selector / Input Column */}
          <div className="lg:col-span-4 border border-stone-300 bg-[#FBF9F5] p-6">
            {mode === 'presets' ? (
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  Select Target Industry
                </p>
                <div className="mt-4 divide-y divide-stone-200">
                  {TRANSPOSITION_PRESETS.map((item) => {
                    const selected = item.id === preset.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedPresetId(item.id)}
                        className="w-full py-3.5 text-left flex items-center justify-between gap-3 group cursor-pointer"
                      >
                        <div>
                          <p
                            className={`text-sm font-medium transition-colors ${
                              selected
                                ? 'text-[#1E3A8A]'
                                : 'text-stone-900 group-hover:text-[#1E3A8A]'
                            }`}
                          >
                            {item.domainName}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-500">
                            {item.archetypeLabel}
                          </p>
                        </div>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            selected
                              ? 'text-[#1E3A8A] translate-x-0.5'
                              : 'text-stone-400 group-hover:text-stone-700'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="custom-domain"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-600"
                  >
                    Unverifiable Domain or Problem
                  </label>
                  <input
                    id="custom-domain"
                    type="text"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    className="mt-2 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                    placeholder="e.g., Algorithmic bond market making"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-constraint"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-600"
                  >
                    Hardest Unbreakable Constraint
                  </label>
                  <textarea
                    id="custom-constraint"
                    rows={3}
                    value={customConstraint}
                    onChange={(e) => setCustomConstraint(e.target.value)}
                    className="mt-2 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                    placeholder="What cannot be violated even when the AI explores aggressively?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-archetype"
                    className="block text-xs font-mono uppercase tracking-wider text-stone-600"
                  >
                    Mathematical Kernel Archetype
                  </label>
                  <select
                    id="custom-archetype"
                    value={customArchetype}
                    onChange={(e) =>
                      setCustomArchetype(e.target.value as ArchetypeId)
                    }
                    className="mt-2 w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  >
                    {Object.values(ARCHETYPE_TEMPLATES).map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        {tpl.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Right Blueprint Specification Panel */}
          <div className="lg:col-span-8 border border-stone-300 bg-[#FBF9F5] p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
              <div>
                <p className="text-xs font-mono text-[#1E3A8A]">
                  {activeBlueprint.archetype} · {activeBlueprint.kernelLanguage}
                </p>
                <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold text-stone-900">
                  {activeBlueprint.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCopyBlueprint}
                className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-3.5 py-2 text-xs font-medium text-stone-800 hover:border-stone-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    <span>Blueprint Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Blueprint</span>
                  </>
                )}
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="border-b border-stone-200 pb-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  01. Unverifiable Empirical Shell
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-stone-700">
                  {activeBlueprint.unverifiableShell}
                </dd>
              </div>

              <div className="border-b border-stone-200 pb-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A]">
                  02. Formalizable Core (The Bridge)
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-stone-900 font-medium">
                  {activeBlueprint.formalizableCore}
                </dd>
              </div>

              <div className="border-b border-stone-200 pb-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  03. Falsifying Empirical Oracle
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-stone-700">
                  {activeBlueprint.empiricalOracle}
                </dd>
              </div>

              <div className="border-b border-stone-200 pb-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  04. Where Durable Value Settles
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-stone-900">
                  {activeBlueprint.whereValueSettles}
                </dd>
              </div>

              <div className="md:col-span-2 bg-[#F4F0E8] border border-stone-300/80 p-5">
                <dt className="text-xs font-mono uppercase tracking-wider text-stone-600">
                  05. Solo Builder Product Wedge &amp; Observable Trigger
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-stone-900">
                  <span className="font-semibold">Build:</span>{' '}
                  {activeBlueprint.productWedge}
                </dd>
                <dd className="mt-2 text-xs font-mono text-stone-600">
                  Observable Trigger: {activeBlueprint.firstObservable}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

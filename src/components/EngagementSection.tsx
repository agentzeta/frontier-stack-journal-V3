import { FormEvent, useState } from 'react';
import { Check, Mail, Send } from 'lucide-react';

const CITY_OPTIONS = [
  'London · 12 Jan 2027 (Summit)',
  'Zurich · 14 Jan 2027 (Summit)',
  'St. Moritz · 15–17 Jan 2027 (Roundtable Only)',
  'Paris · 4 Feb 2027 (Summit)',
  'Bengaluru · 18 Feb 2027 (Summit)'
];

const TRACK_OPTIONS = [
  'Frontier Stack Journal Dispatches',
  'Quantum & PQC Updates',
  'Tokenisation & Digital Securities',
  '2027 Summit Announcements'
];

export function EngagementSection() {
  // Newsletter state
  const [subEmail, setSubEmail] = useState('');
  const [subOrg, setSubOrg] = useState('');
  const [selectedTracks, setSelectedTracks] = useState<string[]>([
    'Frontier Stack Journal Dispatches',
    '2027 Summit Announcements'
  ]);
  const [subLoading, setSubLoading] = useState(false);
  const [subStatus, setSubStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Speaker EOI state
  const [spkName, setSpkName] = useState('');
  const [spkEmail, setSpkEmail] = useState('');
  const [spkOrg, setSpkOrg] = useState('');
  const [spkRole, setSpkRole] = useState('');
  const [spkCity, setSpkCity] = useState(CITY_OPTIONS[0]);
  const [spkFormat, setSpkFormat] = useState('Technical Briefing (20 min)');
  const [spkTitle, setSpkTitle] = useState('');
  const [spkAbstract, setSpkAbstract] = useState('');
  const [spkLinks, setSpkLinks] = useState('');
  const [spkLoading, setSpkLoading] = useState(false);
  const [spkStatus, setSpkStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Sponsor EOI state
  const [spnName, setSpnName] = useState('');
  const [spnEmail, setSpnEmail] = useState('');
  const [spnOrg, setSpnOrg] = useState('');
  const [spnRole, setSpnRole] = useState('');
  const [spnCity, setSpnCity] = useState('Five-City Series (All Hubs)');
  const [spnTier, setSpnTier] = useState('Founding Kernel Partner');
  const [spnNotes, setSpnNotes] = useState('');
  const [spnLoading, setSpnLoading] = useState(false);
  const [spnStatus, setSpnStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const toggleTrack = (track: string) => {
    setSelectedTracks((prev) =>
      prev.includes(track) ? prev.filter((t) => t !== track) : [...prev, track]
    );
  };

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setSubLoading(true);
    setSubStatus(null);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: subEmail,
          organization: subOrg,
          tracks: selectedTracks
        })
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setSubStatus({ type: 'err', text: data.error || 'Could not save subscription.' });
      } else {
        setSubStatus({
          type: 'ok',
          text: data.message || 'Subscribed to Frontier Stack Journal.'
        });
        setSubEmail('');
        setSubOrg('');
      }
    } catch {
      setSubStatus({
        type: 'err',
        text: 'Network error while subscribing. Please write to Frontierstack@proton.me.'
      });
    } finally {
      setSubLoading(false);
    }
  };

  const handleSpeakerSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSpkLoading(true);
    setSpkStatus(null);
    const effectiveFormat = spkCity.includes('St. Moritz')
      ? 'Roundtable Intervention (Non-Attribution)'
      : spkFormat;
    try {
      const res = await fetch('/api/eoi/speaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: spkName,
          email: spkEmail,
          organization: spkOrg,
          role: spkRole,
          preferredCity: spkCity,
          format: effectiveFormat,
          talkTitle: spkTitle,
          abstract: spkAbstract,
          links: spkLinks
        })
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setSpkStatus({ type: 'err', text: data.error || 'Submission failed.' });
      } else {
        setSpkStatus({
          type: 'ok',
          text: data.message || 'Speaker expression of interest received.'
        });
        setSpkName('');
        setSpkEmail('');
        setSpkOrg('');
        setSpkRole('');
        setSpkTitle('');
        setSpkAbstract('');
        setSpkLinks('');
      }
    } catch {
      setSpkStatus({
        type: 'err',
        text: 'Network error. You may also send proposals to Frontierstack@proton.me.'
      });
    } finally {
      setSpkLoading(false);
    }
  };

  const handleSponsorSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSpnLoading(true);
    setSpnStatus(null);
    try {
      const res = await fetch('/api/eoi/sponsor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: spnName,
          email: spnEmail,
          organization: spnOrg,
          role: spnRole,
          preferredCity: spnCity,
          interestTier: spnTier,
          notes: spnNotes
        })
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setSpnStatus({ type: 'err', text: data.error || 'Submission failed.' });
      } else {
        setSpnStatus({
          type: 'ok',
          text: data.message || 'Sponsor expression of interest logged.'
        });
        setSpnName('');
        setSpnEmail('');
        setSpnOrg('');
        setSpnRole('');
        setSpnNotes('');
      }
    } catch {
      setSpnStatus({
        type: 'err',
        text: 'Network error. Please write directly to Frontierstack@proton.me.'
      });
    } finally {
      setSpnLoading(false);
    }
  };

  return (
    <section id="newsletter" className="border-t border-stone-300/80 bg-[#F4F0E8]/60 py-16">
      <div className="mx-auto max-w-6xl px-6 space-y-14">
        {/* NEWSLETTER & JOURNAL SUBSCRIPTION */}
        <div className="border border-stone-300 bg-[#FBF9F5] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
              Reader Subscription &amp; Print Dispatches
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
              Subscribe to Frontier Stack Journal
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Receive new long-form dispatches, monthly Verification &amp; PQC Observables digests, institutional edition notices, and priority delegate invitations for London, Zurich, St. Moritz, Paris, and Bengaluru.
            </p>
            <p className="mt-4 text-xs font-mono text-stone-700">
              Editorial &amp; Institutional Subscriptions Desk:{' '}
              <a
                href="mailto:Frontierstack@proton.me"
                className="text-[#1E3A8A] underline"
              >
                Frontierstack@proton.me
              </a>
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sub-email"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1.5"
                >
                  Work or Personal Email *
                </label>
                <input
                  id="sub-email"
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="reader@institution.org"
                  className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="sub-org"
                  className="block text-xs font-mono uppercase tracking-wider text-stone-600 mb-1.5"
                >
                  Organization / Research Group
                </label>
                <input
                  id="sub-org"
                  type="text"
                  value={subOrg}
                  onChange={(e) => setSubOrg(e.target.value)}
                  placeholder="Lab, Fund, University, or Independent"
                  className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-stone-600 mb-2">
                Select Coverage Tracks
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {TRACK_OPTIONS.map((track) => (
                  <label
                    key={track}
                    className="flex items-center gap-2 border border-stone-300/80 bg-[#F4F0E8]/60 px-3 py-2 cursor-pointer text-stone-800"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTracks.includes(track)}
                      onChange={() => toggleTrack(track)}
                      className="accent-[#1E3A8A]"
                    />
                    <span>{track}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={subLoading}
                className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-5 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{subLoading ? 'Registering...' : 'Subscribe Now'}</span>
              </button>

              {subStatus && (
                <p
                  className={`text-xs font-mono ${
                    subStatus.type === 'ok' ? 'text-[#1E3A8A]' : 'text-red-800'
                  }`}
                >
                  {subStatus.text}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* TWO SEPARATE EXPRESSION OF INTEREST FORMS: SPEAKERS & SPONSORS */}
        <div id="eoi-forms" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-stone-300 pb-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
                2027 Summit Series Participation · Direct Inquiries: Frontierstack@proton.me
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-stone-900">
                Speaker &amp; Sponsor Expressions of Interest
              </h2>
            </div>
            <a
              href="mailto:Frontierstack@proton.me?subject=Frontier%20Stack%202027%20Series%20Inquiry"
              className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-4 py-2 text-xs font-mono text-stone-900 hover:border-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
              <span>Frontierstack@proton.me</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* FORM 1: SPEAKER EXPRESSION OF INTEREST */}
            <form
              onSubmit={handleSpeakerSubmit}
              className="border border-stone-300 bg-[#FBF9F5] p-6 md:p-7 space-y-4"
            >
              <div className="border-b border-stone-200 pb-3">
                <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A]">
                  Form 01 · Program &amp; Technical Desk
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-stone-900">
                  Speaker Expression of Interest
                </h3>
                <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                  For AI architects, compute/inference systems leads, cryptographers, silicon verification engineers, and researchers proposing a technical talk or St. Moritz Roundtable intervention.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="spk-name" className="block text-xs font-mono text-stone-600 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="spk-name"
                    type="text"
                    required
                    value={spkName}
                    onChange={(e) => setSpkName(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="spk-email" className="block text-xs font-mono text-stone-600 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="spk-email"
                    type="email"
                    required
                    value={spkEmail}
                    onChange={(e) => setSpkEmail(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="spk-org" className="block text-xs font-mono text-stone-600 mb-1">
                    Organization / Lab *
                  </label>
                  <input
                    id="spk-org"
                    type="text"
                    required
                    value={spkOrg}
                    onChange={(e) => setSpkOrg(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="spk-role" className="block text-xs font-mono text-stone-600 mb-1">
                    Title / Role
                  </label>
                  <input
                    id="spk-role"
                    type="text"
                    value={spkRole}
                    onChange={(e) => setSpkRole(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="spk-city" className="block text-xs font-mono text-stone-600 mb-1">
                    Target Location *
                  </label>
                  <select
                    id="spk-city"
                    value={spkCity}
                    onChange={(e) => setSpkCity(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  >
                    {CITY_OPTIONS.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="spk-format" className="block text-xs font-mono text-stone-600 mb-1">
                    Session Format
                  </label>
                  {spkCity.includes('St. Moritz') ? (
                    <input
                      id="spk-format"
                      type="text"
                      readOnly
                      value="Roundtable Intervention Only (No Keynotes)"
                      className="w-full border border-stone-300 bg-[#F4F0E8] px-3 py-2 text-xs font-mono text-[#1E3A8A]"
                    />
                  ) : (
                    <select
                      id="spk-format"
                      value={spkFormat}
                      onChange={(e) => setSpkFormat(e.target.value)}
                      className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                    >
                      <option>Technical Briefing (20 min)</option>
                      <option>Fireside Conversation</option>
                      <option>Working Clinic / Demo Lead</option>
                    </select>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="spk-title" className="block text-xs font-mono text-stone-600 mb-1">
                  Proposed Topic / Intervention Title *
                </label>
                <input
                  id="spk-title"
                  type="text"
                  required
                  value={spkTitle}
                  onChange={(e) => setSpkTitle(e.target.value)}
                  placeholder="e.g., Formal Invariants for Bounded Inference Agents"
                  className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="spk-abstract" className="block text-xs font-mono text-stone-600 mb-1">
                  Technical Abstract (Primary Findings / Scope) *
                </label>
                <textarea
                  id="spk-abstract"
                  rows={3}
                  required
                  value={spkAbstract}
                  onChange={(e) => setSpkAbstract(e.target.value)}
                  placeholder="Outline the mechanism, benchmark, or question you intend to examine..."
                  className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="spk-links" className="block text-xs font-mono text-stone-600 mb-1">
                  Reference Paper / Repository / Site (Optional)
                </label>
                <input
                  id="spk-links"
                  type="text"
                  value={spkLinks}
                  onChange={(e) => setSpkLinks(e.target.value)}
                  placeholder="https://arxiv.org/... or GitHub URL"
                  className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={spkLoading}
                className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-4 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{spkLoading ? 'Submitting...' : 'Submit Speaker EOI'}</span>
              </button>

              {spkStatus && (
                <p
                  className={`flex items-center gap-1.5 text-xs font-mono ${
                    spkStatus.type === 'ok' ? 'text-[#1E3A8A]' : 'text-red-800'
                  }`}
                >
                  {spkStatus.type === 'ok' && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>{spkStatus.text}</span>
                </p>
              )}
            </form>

            {/* FORM 2: SPONSOR EXPRESSION OF INTEREST */}
            <form
              onSubmit={handleSponsorSubmit}
              className="border border-stone-300 bg-[#FBF9F5] p-6 md:p-7 space-y-4"
            >
              <div className="border-b border-stone-200 pb-3">
                <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A]">
                  Form 02 · Partnerships &amp; Underwriting Desk
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-stone-900">
                  Sponsor Expression of Interest
                </h3>
                <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                  Request the 2027 Summit Series Sponsorship Brochure, St. Moritz Roundtable patronage options, or Frontier Stack Journal print placements directly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="spn-name" className="block text-xs font-mono text-stone-600 mb-1">
                    Contact Name *
                  </label>
                  <input
                    id="spn-name"
                    type="text"
                    required
                    value={spnName}
                    onChange={(e) => setSpnName(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="spn-email" className="block text-xs font-mono text-stone-600 mb-1">
                    Work Email *
                  </label>
                  <input
                    id="spn-email"
                    type="email"
                    required
                    value={spnEmail}
                    onChange={(e) => setSpnEmail(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="spn-org" className="block text-xs font-mono text-stone-600 mb-1">
                    Organization *
                  </label>
                  <input
                    id="spn-org"
                    type="text"
                    required
                    value={spnOrg}
                    onChange={(e) => setSpnOrg(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="spn-role" className="block text-xs font-mono text-stone-600 mb-1">
                    Role / Department
                  </label>
                  <input
                    id="spn-role"
                    type="text"
                    value={spnRole}
                    onChange={(e) => setSpnRole(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="spn-city" className="block text-xs font-mono text-stone-600 mb-1">
                    Geographic Focus *
                  </label>
                  <select
                    id="spn-city"
                    value={spnCity}
                    onChange={(e) => setSpnCity(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  >
                    <option>Five-City Series (All Hubs)</option>
                    {CITY_OPTIONS.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                    <option>Print Magazine Distribution Only</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="spn-tier" className="block text-xs font-mono text-stone-600 mb-1">
                    Partnership Interest *
                  </label>
                  <select
                    id="spn-tier"
                    value={spnTier}
                    onChange={(e) => setSpnTier(e.target.value)}
                    className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                  >
                    <option>Founding Kernel Partner</option>
                    <option>Track Underwriter</option>
                    <option>St. Moritz Platinum / Gold Roundtable Sponsor</option>
                    <option>St. Moritz Participant Seat ($5,000)</option>
                    <option>Research Fellow Patron</option>
                    <option>Journal Print Placement (Full A4 / Split Vertical)</option>
                    <option>Institutional Briefing Multi-Seat License</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="spn-notes" className="block text-xs font-mono text-stone-600 mb-1">
                  Objectives &amp; Preferred Briefing Topics (Optional)
                </label>
                <textarea
                  id="spn-notes"
                  rows={4}
                  value={spnNotes}
                  onChange={(e) => setSpnNotes(e.target.value)}
                  placeholder="Share delegate profiles you are hoping to meet, print timing, or request the 2027 PDF brochure..."
                  className="w-full border border-stone-300 bg-[#FBF9F5] px-3 py-2 text-xs text-stone-900 focus:border-[#1E3A8A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={spnLoading}
                className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-4 py-2.5 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{spnLoading ? 'Submitting...' : 'Submit Sponsor EOI'}</span>
              </button>

              {spnStatus && (
                <p
                  className={`flex items-center gap-1.5 text-xs font-mono ${
                    spnStatus.type === 'ok' ? 'text-[#1E3A8A]' : 'text-red-800'
                  }`}
                >
                  {spnStatus.type === 'ok' && <Check className="h-3.5 w-3.5 shrink-0" />}
                  <span>{spnStatus.text}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Users, ArrowLeft, ShieldAlert } from 'lucide-react';
import { SUMMIT_LOCATION_PAGES, CitySlug, SummitLocationPage } from '../data/summitSeries';

function parseCityFromHash(): CitySlug | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.toLowerCase();
  const match = hash.match(/^#summit\/(london|zurich|st-moritz|paris|bengaluru)$/);
  return match ? (match[1] as CitySlug) : null;
}

export function SummitSection() {
  const [selectedCity, setSelectedCity] = useState<CitySlug | null>(() => parseCityFromHash());
  const [coverError, setCoverError] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const city = parseCityFromHash();
      if (city) {
        setSelectedCity(city);
      } else if (window.location.hash === '#summit') {
        setSelectedCity(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const selectCityPage = (slug: CitySlug | null) => {
    setSelectedCity(slug);
    if (typeof window !== 'undefined') {
      const targetHash = slug ? `#summit/${slug}` : '#summit';
      window.history.replaceState(null, '', targetHash);
    }
  };

  const activeLocation: SummitLocationPage | null = selectedCity
    ? SUMMIT_LOCATION_PAGES.find((c) => c.slug === selectedCity) ?? null
    : null;

  return (
    <section id="summit" className="border-t border-stone-300/80 bg-[#FBF9F5] py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Series Masthead */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-stone-300 pb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#1E3A8A] font-mono">
              Frontier Stack Summit Series · January – February 2027
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
              London · Zurich · St. Moritz Roundtable · Paris · Bengaluru
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
              Four full-day practitioner summits and one strictly closed-door Alpine roundtable uniting frontier AI architects, formal verification researchers, post-quantum cryptographers, silicon designers, and institutional capital.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="#eoi-forms"
              className="border border-stone-300 bg-[#FBF9F5] px-3.5 py-2 text-xs font-medium text-stone-900 hover:border-stone-900 transition-colors whitespace-nowrap"
            >
              Speaker Interest
            </a>
            <a
              href="#eoi-forms"
              className="border border-stone-900 bg-stone-900 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] transition-colors whitespace-nowrap"
            >
              Sponsor Inquiry
            </a>
          </div>
        </div>

        {/* City Navigation Strip (Overview + 5 Dedicated Location Pages) */}
        <div
          role="tablist"
          aria-label="Frontier Stack Summit Series Locations"
          className="mt-6 flex flex-wrap items-center gap-1.5 bg-[#EFECE4] p-1.5 border border-stone-300/80"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeLocation === null}
            onClick={() => selectCityPage(null)}
            className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeLocation === null
                ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                : 'text-stone-600 hover:text-stone-950'
            }`}
          >
            Series Overview (All 5 Cities)
          </button>

          {SUMMIT_LOCATION_PAGES.map((loc) => {
            const active = activeLocation?.slug === loc.slug;
            return (
              <button
                key={loc.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectCityPage(loc.slug)}
                className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {loc.city} {loc.isRoundtable ? '(Roundtable)' : '(Summit)'}
              </button>
            );
          })}
        </div>

        {/* VIEW A: SERIES OVERVIEW + FRONTIER STACK SUMMIT DESCRIPTION */}
        {activeLocation === null && (
          <div className="mt-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Cover Exhibit */}
              <div className="lg:col-span-4 border border-stone-300 bg-[#F4F0E8] p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-500 pb-3 border-b border-stone-300/70">
                    2027 Summit Series Folio
                  </p>
                  <div className="mt-4 overflow-hidden border border-stone-300 bg-[#FBF9F5]">
                    {!coverError ? (
                      <img
                        src="/src/assets/images/summit_brochure_cover_1796808018268.jpg"
                        alt="Frontier Stack Summit Series architectural cover representing London, Zurich, St. Moritz Roundtable, Paris, and Bengaluru"
                        referrerPolicy="no-referrer"
                        onError={() => setCoverError(true)}
                        className="w-full h-80 object-cover"
                      />
                    ) : (
                      <div className="h-80 flex flex-col items-center justify-center p-6 text-center bg-[#EBE6DF]">
                        <p className="font-display text-2xl font-semibold text-stone-900">
                          Frontier Stack Series
                        </p>
                        <p className="mt-2 text-xs font-mono text-stone-600">
                          London · Zurich · St. Moritz · Paris · Bengaluru
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-3 border-t border-stone-300/70 pt-2.5 text-xs font-serif italic text-stone-600">
                  Complimentary archival print editions of Frontier Stack Journal Issue No. 14 are provided to delegates at every stop.
                </p>
              </div>

              {/* Right: Frontier Stack Summit Description (Targeted Update: City, Date, Time, Who should attend — no article summaries) */}
              <div className="lg:col-span-8 border border-stone-300 bg-[#FBF9F5] p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A]">
                    2027 Global Calendar &amp; Attendee Guide
                  </p>
                  <h3 className="mt-1 font-display text-2xl md:text-3xl font-semibold text-stone-900">
                    Frontier Stack Summit Description
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-700">
                    The Frontier Stack Summit Series gathers technical practitioners and institutional principals across five global capitals of compute, formal mathematics, cryptography, and digital capital. London, Zurich, Paris, and Bengaluru host full-day single-track Summits with strict practitioner rigor; St. Moritz hosts an intimate, non-attribution Roundtable examining human agency and machine intelligence.
                  </p>

                  {/* City / Date / Time Schedule Table */}
                  <div className="mt-6 overflow-x-auto border border-stone-300">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-stone-300 bg-[#F4F0E8] text-[10.5px] font-mono uppercase tracking-wider text-stone-600">
                          <th className="py-2.5 px-3 font-medium">City</th>
                          <th className="py-2.5 px-3 font-medium">Format</th>
                          <th className="py-2.5 px-3 font-medium">Date</th>
                          <th className="py-2.5 px-3 font-medium">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200">
                        {SUMMIT_LOCATION_PAGES.map((loc) => (
                          <tr key={loc.slug} className="hover:bg-[#F4F0E8]/60">
                            <td className="py-2.5 px-3 font-semibold text-stone-900">
                              <button
                                type="button"
                                onClick={() => selectCityPage(loc.slug)}
                                className="text-[#1E3A8A] hover:underline cursor-pointer"
                              >
                                {loc.city}
                              </button>
                            </td>
                            <td className="py-2.5 px-3 font-mono text-stone-700">
                              {loc.isRoundtable ? 'Roundtable Only' : 'Practitioner Summit'}
                            </td>
                            <td className="py-2.5 px-3 text-stone-800 whitespace-nowrap tabular-nums">
                              {loc.date}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-stone-600 tabular-nums">
                              {loc.time}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Who should attend */}
                  <div className="mt-6 border-t border-stone-200 pt-5">
                    <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                      Who Should Attend
                    </p>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-stone-800">
                      <li className="flex gap-2">
                        <span className="font-mono text-[#1E3A8A]">01.</span>
                        <span>Frontier AI architects, compute &amp; inference systems engineers</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="font-mono text-[#1E3A8A]">02.</span>
                        <span>AI security, mechanistic interpretability &amp; observability specialists</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="font-mono text-[#1E3A8A]">03.</span>
                        <span>Zero-knowledge, FHE &amp; post-quantum cryptographers</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="font-mono text-[#1E3A8A]">04.</span>
                        <span>Silicon verification leads &amp; computational biology / chemistry builders</span>
                      </li>
                      <li className="flex gap-2 sm:col-span-2">
                        <span className="font-mono text-[#1E3A8A]">05.</span>
                        <span>Institutional allocators, digital securities desks, family offices, and sovereign fund strategists</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-stone-200 pt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-600">
                  <span>
                    Select any city above or below to view full location pages and local agendas.
                  </span>
                  <span className="font-mono text-stone-800">
                    Desk: Frontierstack@proton.me
                  </span>
                </div>
              </div>
            </div>

            {/* 5 City Directory Cards Linking to Dedicated Location Views */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SUMMIT_LOCATION_PAGES.map((loc) => (
                <div
                  key={loc.slug}
                  className={`border p-6 flex flex-col justify-between ${
                    loc.isRoundtable
                      ? 'border-[#1E3A8A] bg-[#F4F0E8]'
                      : 'border-stone-300 bg-[#FBF9F5]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#1E3A8A] uppercase tracking-wider">
                        {loc.formatLabel} · {loc.country}
                      </span>
                      <span className="text-stone-500 tabular-nums">
                        {loc.date.replace(/Tuesday,|Thursday,/, '').trim()}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold text-stone-900">
                      {loc.city} {loc.isRoundtable ? 'Roundtable' : 'Summit'}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-stone-800">
                      {loc.themeTitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-stone-600">
                      {loc.overview}
                    </p>

                    <div className="mt-4 border-t border-stone-300/70 pt-3 space-y-1 text-xs text-stone-600 font-mono">
                      <p>{loc.time}</p>
                      <p>{loc.venue}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectCityPage(loc.slug)}
                    className="mt-5 w-full border border-stone-900 bg-stone-900 px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    Open {loc.city} Page
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW B: DEDICATED LOCATION PAGE (Summit or St. Moritz Roundtable) */}
        {activeLocation !== null && (
          <div className="mt-8 border border-stone-300 bg-[#FBF9F5] p-6 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
              <button
                type="button"
                onClick={() => selectCityPage(null)}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1E3A8A] hover:underline cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All 5 Series Locations</span>
              </button>

              <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                {activeLocation.isRoundtable
                  ? 'Invitation-Only Closed Roundtable · Strict Non-Attribution'
                  : 'Single-Track Practitioner Summit'}
              </span>
            </div>

            <div className="mt-6">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                {activeLocation.city}, {activeLocation.country} · {activeLocation.formatLabel} Edition
              </p>
              <h3 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900 text-balance">
                Frontier Stack {activeLocation.city} {activeLocation.formatLabel}: {activeLocation.themeTitle}
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-stone-700">
                {activeLocation.overview}
              </p>
            </div>

            {/* Required Core Metadata Grid: City, Date, Time, Venue/Format */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-stone-300 bg-[#F4F0E8] divide-y sm:divide-y-0 sm:divide-x divide-stone-300 text-xs">
              <div className="p-4">
                <p className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-stone-500">
                  <MapPin className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  <span>City &amp; Venue</span>
                </p>
                <p className="mt-1.5 font-medium text-stone-900">{activeLocation.city}</p>
                <p className="mt-0.5 text-stone-600">{activeLocation.venue}</p>
              </div>

              <div className="p-4">
                <p className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-stone-500">
                  <Calendar className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  <span>Date</span>
                </p>
                <p className="mt-1.5 font-medium text-stone-900 tabular-nums">
                  {activeLocation.date}
                </p>
              </div>

              <div className="p-4">
                <p className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-stone-500">
                  <Clock className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  <span>Time</span>
                </p>
                <p className="mt-1.5 font-medium text-stone-900 tabular-nums">
                  {activeLocation.time}
                </p>
              </div>

              <div className="p-4">
                <p className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-stone-500">
                  <Users className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                  <span>Format</span>
                </p>
                <p className="mt-1.5 font-medium text-stone-900">{activeLocation.capacity}</p>
              </div>
            </div>

            {/* St. Moritz Exclusive Roundtable Architecture */}
            {activeLocation.specialFormatNotes && (
              <div className="mt-10 space-y-8">
                <div className="border border-[#1E3A8A] bg-[#F4F0E8] p-6">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="h-5 w-5 text-[#1E3A8A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#1E3A8A]">
                        {activeLocation.specialFormatNotes.premiseTitle}
                      </p>
                      <p className="mt-1.5 text-sm font-medium text-stone-900">
                        {activeLocation.specialFormatNotes.houseRules}
                      </p>
                      <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                        {activeLocation.specialFormatNotes.premiseBody}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Six Core Questions + Three-Day Alpine Schedule */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 border border-stone-300 bg-[#FBF9F5] p-6">
                    <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                      Six Examining Inquiries · St. Moritz Decision Memorandum
                    </p>
                    <div className="mt-4 divide-y divide-stone-200">
                      {activeLocation.specialFormatNotes.sixQuestions.map((item) => (
                        <div key={item.topic} className="py-3 first:pt-0 last:pb-0">
                          <span className="font-mono text-xs text-[#1E3A8A] uppercase">
                            {item.topic}
                          </span>
                          <p className="mt-1 text-sm text-stone-800">{item.question}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-6">
                    <div className="border border-stone-300 bg-[#F4F0E8] p-6">
                      <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                        Three-Day Weekend Flow
                      </p>
                      <div className="mt-3 space-y-3 text-sm">
                        {activeLocation.specialFormatNotes.weekendItinerary.map((day) => (
                          <div key={day.day} className="border-b border-stone-300/70 pb-2.5 last:border-b-0 last:pb-0">
                            <p className="font-mono text-xs text-[#1E3A8A]">{day.day}</p>
                            <p className="mt-1 text-stone-800">{day.schedule}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border border-stone-300 bg-[#FBF9F5] p-6">
                      <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                        Roundtable Allocations &amp; Patronage
                      </p>
                      <div className="mt-3 space-y-3 text-xs">
                        {activeLocation.specialFormatNotes.roundtableAllocations.map((tier) => (
                          <div key={tier.tier} className="border-b border-stone-200 pb-2.5 last:border-b-0 last:pb-0">
                            <div className="flex items-baseline justify-between font-semibold text-stone-900">
                              <span>{tier.tier}</span>
                              <span className="font-mono text-[#1E3A8A]">{tier.contribution}</span>
                            </div>
                            <p className="mt-1 text-stone-600">{tier.allocation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Agenda & Who Should Attend */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                  {activeLocation.isRoundtable
                    ? 'Saturday 16 January · The Four Movements'
                    : `${activeLocation.city} Program Agenda`}
                </p>
                <div className="mt-4 divide-y divide-stone-200 border border-stone-300">
                  {activeLocation.agenda.map((slot) => (
                    <div key={slot.time} className="p-4 flex flex-col sm:flex-row sm:gap-6">
                      <span className="font-mono text-xs text-[#1E3A8A] shrink-0 w-28 tabular-nums">
                        {slot.time}
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-semibold text-stone-900">
                          {slot.title}
                        </h4>
                        <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                          {slot.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="border border-stone-300 bg-[#F4F0E8] p-6">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Who Should Attend
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-stone-800">
                    {activeLocation.whoShouldAttend.map((who, idx) => (
                      <li key={idx} className="flex gap-2 leading-relaxed">
                        <span className="font-mono text-xs text-[#1E3A8A] pt-0.5">—</span>
                        <span>{who}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-stone-300 bg-[#FBF9F5] p-6 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Participate in {activeLocation.city}
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600">
                    Submit a speaking intervention or underwriting inquiry below, or write directly to{' '}
                    <a
                      href={`mailto:Frontierstack@proton.me?subject=${encodeURIComponent(
                        `Frontier Stack ${activeLocation.city} Inquiry`
                      )}`}
                      className="font-mono text-[#1E3A8A] underline"
                    >
                      Frontierstack@proton.me
                    </a>
                    .
                  </p>
                  <div className="flex flex-col gap-2 pt-1">
                    <a
                      href="#eoi-forms"
                      className="text-center border border-stone-900 bg-stone-900 px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#1E3A8A] hover:border-[#1E3A8A] transition-colors"
                    >
                      Submit Speaker / Sponsor EOI
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

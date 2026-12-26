import { Mail } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-300/80 bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Frontier Stack Journal
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
        >
          <a
            href="#dispatches"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-950 hover:underline hover:underline-offset-4"
          >
            Dispatches
          </a>
          <a
            href="#briefings"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-950 hover:underline hover:underline-offset-4"
          >
            Briefings
          </a>
          <a
            href="#roundtables"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-950 hover:underline hover:underline-offset-4"
          >
            Roundtables
          </a>
          <a
            href="#opportunities"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-950 hover:underline hover:underline-offset-4"
          >
            Opportunities
          </a>
          <a
            href="#summit"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-stone-950 hover:underline hover:underline-offset-4"
          >
            Summits
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#newsletter"
            className="inline-flex items-center gap-2 border border-stone-900 bg-stone-900 px-4 py-2 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#1E3A8A] hover:border-[#1E3A8A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Subscribe</span>
          </a>
        </div>
      </div>
    </header>
  );
}

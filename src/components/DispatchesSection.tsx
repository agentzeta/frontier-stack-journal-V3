import { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/articles';
import { articleToMarkdown, downloadTextFile } from '../utils/exportMarkdown';

export function DispatchesSection() {
  const [activeId, setActiveId] = useState<string>(JOURNAL_ARTICLES[0].id);
  const [copied, setCopied] = useState(false);
  const [infoImgError, setInfoImgError] = useState(false);
  const [primaryImgError, setPrimaryImgError] = useState(false);

  const activeArticle =
    JOURNAL_ARTICLES.find((a) => a.id === activeId) ?? JOURNAL_ARTICLES[0];

  const handleCopyMarkdown = async () => {
    const md = articleToMarkdown(activeArticle);
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      downloadTextFile(`${activeArticle.id}.md`, md);
    }
  };

  const handleDownloadArticle = () => {
    downloadTextFile(
      `frontier-stack-${activeArticle.id}.md`,
      articleToMarkdown(activeArticle)
    );
  };

  return (
    <section id="dispatches" className="border-b border-stone-300/80 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-stone-300 pb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
              Frontier Stack Journal · Issue No. 14 Articles
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-stone-900">
              Journal Dispatches
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select Frontier Stack Journal article"
            className="flex flex-wrap items-center gap-1.5 bg-[#EFECE4] p-1 border border-stone-300/70"
          >
            {JOURNAL_ARTICLES.map((article) => {
              const isActive = article.id === activeArticle.id;
              return (
                <button
                  key={article.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveId(article.id);
                    setInfoImgError(false);
                    setPrimaryImgError(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-xs border border-stone-300/80'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {article.navLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 70 / 30 Asymmetric Reading Canvas */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <article className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-stone-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 font-mono">
                <span>{activeArticle.issueNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.kicker}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-stone-900 hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                      <span>Copied Article</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Markdown</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadArticle}
                  className="inline-flex items-center gap-1.5 border border-stone-300 bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-stone-700 hover:border-stone-900 hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save .md</span>
                </button>
              </div>
            </div>

            <header className="mt-8">
              <h3 className="font-display text-3xl md:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] text-stone-900 text-balance">
                {activeArticle.title}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-stone-600 max-w-2xl">
                {activeArticle.subtitle}
              </p>
              <p className="mt-3 text-xs text-stone-500">
                By {activeArticle.author}
              </p>
            </header>

            <div className="mt-8 max-w-prose space-y-6 text-[16.5px] leading-[1.78] text-stone-800">
              <p className="editorial-dropcap">{activeArticle.leadSummary}</p>

              <blockquote className="my-8 border-y border-stone-300 py-6 font-display text-2xl italic leading-snug text-stone-900">
                “{activeArticle.pullQuote}”
              </blockquote>

              {activeArticle.infographic && (
                <figure className="my-8 border border-stone-300 bg-[#F4F0E8] p-4">
                  {!infoImgError ? (
                    <img
                      src={activeArticle.infographic.src.startsWith("/")?import.meta.env.BASE_URL+activeArticle.infographic.src.slice(1):activeArticle.infographic.src}
                      alt={activeArticle.infographic.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setInfoImgError(true)}
                      className="w-full h-auto border border-stone-300 bg-[#FBF9F5]"
                    />
                  ) : (
                    <div className="border border-stone-300 bg-[#FBF9F5] p-6 text-sm text-stone-700">
                      <p className="font-display text-lg font-semibold text-stone-900">
                        {activeArticle.title}
                      </p>
                      <p className="mt-1 text-xs font-mono text-stone-600">
                        {activeArticle.infographic.alt}
                      </p>
                    </div>
                  )}
                  <figcaption className="mt-3 text-xs font-serif italic text-stone-600">
                    {activeArticle.infographic.caption}
                  </figcaption>
                </figure>
              )}

              {activeArticle.primarySourceFigure && (
                <figure className="my-8 border border-stone-300 bg-[#F4F0E8] p-4">
                  {!primaryImgError ? (
                    <img
                      src={activeArticle.primarySourceFigure.src.startsWith("/")?import.meta.env.BASE_URL+activeArticle.primarySourceFigure.src.slice(1):activeArticle.primarySourceFigure.src}
                      alt={activeArticle.primarySourceFigure.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setPrimaryImgError(true)}
                      className="w-full h-auto border border-stone-300 bg-white"
                    />
                  ) : (
                    <div className="border border-stone-300 bg-[#FBF9F5] p-5 text-sm text-stone-700">
                      <p className="font-semibold text-stone-900">
                        arXiv:2608.13637 · Appendix B.6 Summary
                      </p>
                      <p className="mt-1">
                        Set the epistemic contract first; Parallelism with controls; Route around the claimant; Expect the result to arrive sideways; Stop when the loop saturates.
                      </p>
                    </div>
                  )}
                  <figcaption className="mt-3 text-xs font-serif italic text-stone-600">
                    {activeArticle.primarySourceFigure.caption}
                  </figcaption>
                </figure>
              )}

              {activeArticle.sections.map((section) => (
                <div key={section.id} id={section.id} className="space-y-4 pt-4 scroll-mt-24">
                  <h4 className="font-display text-2xl font-semibold leading-snug text-stone-900 text-balance">
                    {section.heading}
                  </h4>
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              ))}

              <div className="mt-10 border border-stone-300 bg-[#F4F0E8] p-6">
                <p className="text-xs uppercase tracking-widest text-[#1E3A8A] font-mono">
                  Editorial Takeaway
                </p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-stone-900 font-medium">
                  {activeArticle.keyTakeaway}
                </p>
              </div>
            </div>
          </article>

          {/* 30% Margin Notes & Issue Index Rail */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <div className="border border-stone-300 bg-[#F4F0E8]/70 p-6">
              <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
                Margin Annotations
              </p>
              <div className="mt-4 divide-y divide-stone-300/70">
                {activeArticle.marginNotes.map((note) => (
                  <div key={note.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-xs font-mono text-[#1E3A8A]">
                      Note {note.anchor} · {note.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-700">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-stone-300 bg-[#FBF9F5] p-6">
              <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
                In This Dispatch
              </p>
              <ul className="mt-4 divide-y divide-stone-200">
                {activeArticle.sections.map((section) => (
                  <li key={section.id} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={`#${section.id}`}
                      className="block text-sm leading-snug text-stone-800 hover:text-[#1E3A8A] transition-colors"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-stone-300 bg-[#FBF9F5] p-6">
              <p className="text-xs uppercase tracking-widest text-stone-500 font-mono">
                Issue No. 14 Index ({JOURNAL_ARTICLES.length} Articles)
              </p>
              <ul className="mt-4 divide-y divide-stone-200">
                {JOURNAL_ARTICLES.map((item) => {
                  const selected = item.id === activeArticle.id;
                  return (
                    <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(item.id);
                          setInfoImgError(false);
                          setPrimaryImgError(false);
                        }}
                        className="w-full text-left group cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
                          <span>{item.issueNumber}</span>
                          <span>{item.readTime}</span>
                        </div>
                        <p
                          className={`mt-1 font-display text-lg leading-snug transition-colors ${
                            selected
                              ? 'font-semibold text-[#1E3A8A]'
                              : 'text-stone-900 group-hover:text-[#1E3A8A]'
                          }`}
                        >
                          {item.title}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

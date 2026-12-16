import { JOURNAL_ARTICLES, JournalArticle } from '../data/articles';
import { INSTITUTIONAL_BRIEFINGS } from '../data/briefings';
import { DOMAIN_MATRIX } from '../data/domainMatrix';
import { OPPORTUNITIES } from '../data/opportunities';
import { TRANSPOSITION_PRESETS } from '../data/transposition';

export function articleToMarkdown(article: JournalArticle): string {
  const lines: string[] = [
    `# ${article.title}`,
    `_${article.subtitle}_`,
    '',
    `${article.issueNumber} · ${article.kicker} · ${article.author} · ${article.date} · ${article.readTime}`,
    '',
    `> ${article.pullQuote}`,
    '',
    article.leadSummary,
    ''
  ];

  for (const sec of article.sections) {
    lines.push(`## ${sec.heading}`, '');
    for (const p of sec.paragraphs) {
      lines.push(p, '');
    }
  }

  if (article.marginNotes.length > 0) {
    lines.push('### Margin Notes', '');
    for (const note of article.marginNotes) {
      lines.push(`- **Note ${note.anchor} — ${note.title}:** ${note.body}`);
    }
    lines.push('');
  }

  lines.push(`**Editorial Takeaway:** ${article.keyTakeaway}`, '');
  return lines.join('\n');
}

export function buildFullIssueMarkdown(): string {
  const header = [
    '# Frontier Stack Journal — Issue No. 14 (December 2026)',
    '## Formal Harnesses, Jagged ASI, Quantum Cryptography & Institutional Capital',
    '',
    '---',
    ''
  ];

  const articlesMd = JOURNAL_ARTICLES.map((a) => articleToMarkdown(a)).join('\n---\n\n');

  const briefingsMd = INSTITUTIONAL_BRIEFINGS.map((b) =>
    [
      `# ${b.publication}: ${b.title}`,
      `_${b.subtitle}_`,
      '',
      `**Executive Thesis:** ${b.executiveThesis}`,
      '',
      ...b.articles.map((art) =>
        [
          `### ${art.number} — ${art.title}`,
          `*${art.subtitle}*`,
          '',
          ...art.paragraphs,
          '',
          `**Desk Takeaway:** ${art.keyMetricOrTakeaway}`,
          ''
        ].join('\n')
      )
    ].join('\n')
  ).join('\n---\n\n');

  const matrixHeader = [
    '',
    '---',
    '',
    '## Domain Transmission & Value-Capture Matrix',
    '',
    '| Domain | Formalizable Mechanism | Transmission Speed | Where Value Settles | Falsifiable Observable | Bottleneck | Builder Wedge |',
    '| --- | --- | --- | --- | --- | --- | --- |'
  ];

  const matrixRows = DOMAIN_MATRIX.map(
    (r) =>
      `| ${r.domain} ${r.citations} | ${r.whyMathBinds} | ${r.channelSpeedLabel} | ${r.whereValueSettles} | ${r.theObservable} | ${r.hiddenBottleneck} | ${r.builderWedge} |`
  );

  const oppHeader = ['', '---', '', '## Opportunities', ''];
  const oppRows = OPPORTUNITIES.map((o) =>
    [
      `### ${o.title} (${o.category.toUpperCase()})`,
      `${o.sponsorOrMarket} · ${o.horizonOrScale} · ${o.eligibilityOrFocus}`,
      '',
      o.summary,
      o.linkHint ? `\nReference: ${o.linkHint}` : '',
      ''
    ].join('\n')
  );

  const transHeader = ['', '---', '', '## Transposition Blueprints', ''];
  const transRows = TRANSPOSITION_PRESETS.map((t) =>
    [
      `### ${t.domainName} (${t.archetypeLabel})`,
      `- **Kernel Stack:** ${t.kernelLanguage}`,
      `- **Unverifiable Shell:** ${t.unverifiableShell}`,
      `- **Formalizable Core:** ${t.formalizableCore}`,
      `- **Empirical Oracle:** ${t.empiricalOracle}`,
      `- **Where Value Settles:** ${t.whereValueSettles}`,
      `- **Product Wedge:** ${t.productWedge}`,
      `- **First Observable:** ${t.firstObservable}`,
      ''
    ].join('\n')
  );

  return [
    ...header,
    articlesMd,
    '\n---\n',
    briefingsMd,
    ...matrixHeader,
    ...matrixRows,
    ...oppHeader,
    ...oppRows,
    ...transHeader,
    ...transRows
  ].join('\n');
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

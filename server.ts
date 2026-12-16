import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import express from 'express';
import type { Request, Response } from 'express';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const DATA_DIR = path.join(ROOT_DIR, 'data');
const LIVE_OPPS_FILE = path.join(DATA_DIR, 'opportunities-live.json');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'newsletter-subscribers.json');
const SPEAKER_EOI_FILE = path.join(DATA_DIR, 'speaker-eoi.json');
const SPONSOR_EOI_FILE = path.join(DATA_DIR, 'sponsor-eoi.json');

export type ScrapedCategory = 'build' | 'grants' | 'hackathons' | 'leadership';

export interface ScrapedOpportunity {
  id: string;
  category: ScrapedCategory;
  title: string;
  sponsorOrMarket: string;
  horizonOrScale: string;
  fitNote: string;
  summary: string;
  sourceUrl: string;
  sourceLabel: string;
  discoveredAt: string;
}

interface LiveFeedStore {
  lastScrapedAt: string | null;
  lastError: string | null;
  sourcesScanned: string[];
  items: ScrapedOpportunity[];
}

interface NewsletterSubscriber {
  id: string;
  email: string;
  organization: string;
  tracks: string[];
  createdAt: string;
}

interface SpeakerEOI {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: string;
  preferredCity: string;
  format: string;
  talkTitle: string;
  abstract: string;
  links: string;
  createdAt: string;
}

interface SponsorEOI {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: string;
  preferredCity: string;
  interestTier: string;
  notes: string;
  createdAt: string;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath: string, data: unknown): void {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function sanitizeText(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 200;
}

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#039;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, dec) => String.fromCharCode(Number(dec)))
    .replace(/\s+/g, ' ')
    .trim();
}

function extractXmlTag(block: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(re);
  if (!match) return '';
  const inner = match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  return decodeXmlEntities(inner.replace(/<[^>]+>/g, ' '));
}

async function fetchArxivOpportunities(): Promise<ScrapedOpportunity[]> {
  const endpoint =
    'https://export.arxiv.org/api/query?search_query=(cat:cs.LO+OR+cat:cs.CR+OR+cat:quant-ph)+AND+(all:Lean+OR+all:verification+OR+all:quantum+OR+all:elliptic+OR+all:interpretability)&sortBy=submittedDate&sortOrder=descending&max_results=6';
  const res = await fetch(endpoint, {
    headers: { 'User-Agent': 'FrontierStackJournal-OpportunityMonitor/1.0' },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`arXiv HTTP ${res.status}`);
  const xml = await res.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  const results: ScrapedOpportunity[] = [];

  for (const entry of entries.slice(0, 5)) {
    const title = extractXmlTag(entry, 'title');
    const summaryRaw = extractXmlTag(entry, 'summary');
    const idUrl = extractXmlTag(entry, 'id');
    const published = extractXmlTag(entry, 'published');
    if (!title || !idUrl || !isSafeHttpsUrl(idUrl)) continue;

    const shortId = idUrl.split('/abs/').pop() || crypto.randomUUID().slice(0, 8);
    const summary =
      summaryRaw.length > 230 ? `${summaryRaw.slice(0, 227).trim()}...` : summaryRaw;

    results.push({
      id: `live-arxiv-${shortId.replace(/[^a-zA-Z0-9.-]/g, '')}`,
      category: 'hackathons',
      title: `arXiv Preprint Catalyst: ${title.slice(0, 120)}`,
      sponsorOrMarket: 'arXiv Primary Feed · Live Research Signal',
      horizonOrScale: published ? `Published ${published.slice(0, 10)}` : 'Recent Preprint',
      fitNote: 'Formal verification, cryptography & quantum frontier signal',
      summary: summary || 'New primary preprint surfaced from arXiv cs.LO / cs.CR / quant-ph.',
      sourceUrl: idUrl.replace(/^http:/, 'https:'),
      sourceLabel: 'arXiv API',
      discoveredAt: new Date().toISOString()
    });
  }
  return results;
}

async function fetchGitHubOpportunities(): Promise<ScrapedOpportunity[]> {
  const endpoint =
    'https://api.github.com/search/repositories?q=(lean4+OR+mathlib4+OR+"post-quantum"+OR+bn254+OR+stark)+stars:>40&sort=updated&order=desc&per_page=6';
  const res = await fetch(endpoint, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'FrontierStackJournal-OpportunityMonitor/1.0'
    },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`GitHub HTTP ${res.status}`);
  const payload = (await res.json()) as {
    items?: Array<{
      id: number;
      full_name: string;
      description: string | null;
      html_url: string;
      stargazers_count: number;
      pushed_at: string;
      language: string | null;
    }>;
  };

  const results: ScrapedOpportunity[] = [];
  for (const repo of (payload.items || []).slice(0, 5)) {
    if (!repo.html_url || !isSafeHttpsUrl(repo.html_url)) continue;
    const lang = repo.language ? `${repo.language} · ` : '';
    results.push({
      id: `live-gh-${repo.id}`,
      category: 'build',
      title: `Open Ecosystem Target: ${repo.full_name}`,
      sponsorOrMarket: `GitHub Open Verification · ${lang}${repo.stargazers_count.toLocaleString()} stars`,
      horizonOrScale: `Updated ${String(repo.pushed_at || '').slice(0, 10)}`,
      fitNote: 'Open-source Lean, ZK, or PQC infrastructure contributor opportunity',
      summary:
        sanitizeText(repo.description, 230) ||
        'Active open-source repository across Lean formalization, STARK proving, or post-quantum tooling.',
      sourceUrl: repo.html_url,
      sourceLabel: 'GitHub Search API',
      discoveredAt: new Date().toISOString()
    });
  }
  return results;
}

async function fetchNsfFundingOpportunities(): Promise<ScrapedOpportunity[]> {
  const endpoint = 'https://www.nsf.gov/rss/rss_www_funding.xml';
  const res = await fetch(endpoint, {
    headers: { 'User-Agent': 'FrontierStackJournal-OpportunityMonitor/1.0' },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`NSF RSS HTTP ${res.status}`);
  const xml = await res.text();
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  const relevantRegex =
    /quantum|math|computing|security|ai|intelligence|semiconductor|biology|materials|cyber|encryption/i;
  const results: ScrapedOpportunity[] = [];

  for (const rawItem of items) {
    const title = extractXmlTag(rawItem, 'title');
    const link = extractXmlTag(rawItem, 'link');
    const desc = extractXmlTag(rawItem, 'description');
    const pubDate = extractXmlTag(rawItem, 'pubDate');
    if (!title || !link || !isSafeHttpsUrl(link)) continue;
    if (!relevantRegex.test(`${title} ${desc}`) && results.length >= 2) continue;

    const hash = crypto.createHash('sha1').update(link).digest('hex').slice(0, 10);
    results.push({
      id: `live-nsf-${hash}`,
      category: 'grants',
      title: title.slice(0, 130),
      sponsorOrMarket: 'U.S. National Science Foundation · Live Solicitation',
      horizonOrScale: pubDate ? pubDate.slice(0, 16) : 'Active Solicitation',
      fitNote: 'Non-dilutive federal research & translation solicitation',
      summary:
        (desc.length > 230 ? `${desc.slice(0, 227).trim()}...` : desc) ||
        'Live NSF funding solicitation indexed automatically from NSF.gov.',
      sourceUrl: link,
      sourceLabel: 'NSF Funding RSS',
      discoveredAt: new Date().toISOString()
    });
    if (results.length >= 4) break;
  }
  return results;
}

let scrapeInFlight: Promise<LiveFeedStore> | null = null;

async function runLiveScrape(): Promise<LiveFeedStore & { addedCount: number }> {
  const existing = readJsonFile<LiveFeedStore>(LIVE_OPPS_FILE, {
    lastScrapedAt: null,
    lastError: null,
    sourcesScanned: [],
    items: []
  });

  if (!scrapeInFlight) {
    scrapeInFlight = (async () => {
      const scanned: string[] = [];
      const errors: string[] = [];
      const fetched: ScrapedOpportunity[] = [];

      const jobs: Array<{ name: string; fn: () => Promise<ScrapedOpportunity[]> }> = [
        { name: 'arXiv (cs.LO / cs.CR / quant-ph)', fn: fetchArxivOpportunities },
        { name: 'GitHub (Lean4 / PQC / STARK)', fn: fetchGitHubOpportunities },
        { name: 'NSF Funding Solicitations RSS', fn: fetchNsfFundingOpportunities }
      ];

      const settled = await Promise.allSettled(jobs.map((j) => j.fn()));
      settled.forEach((outcome, idx) => {
        const label = jobs[idx].name;
        if (outcome.status === 'fulfilled') {
          scanned.push(label);
          fetched.push(...outcome.value);
        } else {
          errors.push(`${label}: ${outcome.reason instanceof Error ? outcome.reason.message : 'unavailable'}`);
        }
      });

      const byId = new Map<string, ScrapedOpportunity>();
      for (const item of existing.items) {
        byId.set(item.id, item);
      }
      for (const item of fetched) {
        byId.set(item.id, item);
      }

      const merged = Array.from(byId.values())
        .sort((a, b) => b.discoveredAt.localeCompare(a.discoveredAt))
        .slice(0, 24);

      const updated: LiveFeedStore = {
        lastScrapedAt: new Date().toISOString(),
        lastError: errors.length > 0 && scanned.length === 0 ? errors.join('; ') : null,
        sourcesScanned: scanned,
        items: merged
      };

      writeJsonFile(LIVE_OPPS_FILE, updated);
      return updated;
    })();
  }

  try {
    const prevCount = existing.items.length;
    const store = await scrapeInFlight;
    const addedCount = Math.max(0, store.items.length - prevCount);
    return { ...store, addedCount };
  } finally {
    scrapeInFlight = null;
  }
}

async function startServer() {
  ensureDataDir();

  const app = express();
  app.use(express.json({ limit: '100kb' }));

  // Live Opportunities feed (GET)
  app.get('/api/opportunities', async (_req: Request, res: Response) => {
    try {
      let store = readJsonFile<LiveFeedStore>(LIVE_OPPS_FILE, {
        lastScrapedAt: null,
        lastError: null,
        sourcesScanned: [],
        items: []
      });
      if (store.items.length === 0 && !store.lastScrapedAt) {
        store = await runLiveScrape();
      }
      res.json(store);
    } catch {
      res.status(500).json({ error: 'Unable to load opportunities feed.' });
    }
  });

  // Trigger Live Scraper refresh (POST)
  app.post('/api/opportunities/scrape', async (_req: Request, res: Response) => {
    try {
      const result = await runLiveScrape();
      res.json({
        ok: true,
        addedCount: result.addedCount,
        lastScrapedAt: result.lastScrapedAt,
        sourcesScanned: result.sourcesScanned,
        lastError: result.lastError,
        items: result.items
      });
    } catch {
      res.status(500).json({ ok: false, error: 'Live scan failed cleanly; existing entries preserved.' });
    }
  });

  // Newsletter subscription endpoint (POST)
  app.post('/api/subscribe', (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const email = sanitizeText(body.email, 200).toLowerCase();
    const organization = sanitizeText(body.organization, 160);
    const rawTracks = Array.isArray(body.tracks) ? body.tracks : [];
    const tracks = rawTracks
      .map((t) => sanitizeText(t, 80))
      .filter(Boolean)
      .slice(0, 6);

    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const list = readJsonFile<NewsletterSubscriber[]>(SUBSCRIBERS_FILE, []);
    const exists = list.some((s) => s.email === email);
    if (!exists) {
      list.push({
        id: crypto.randomUUID(),
        email,
        organization,
        tracks: tracks.length > 0 ? tracks : ['Frontier Stack Journal'],
        createdAt: new Date().toISOString()
      });
      writeJsonFile(SUBSCRIBERS_FILE, list);
    }

    res.json({
      ok: true,
      alreadySubscribed: exists,
      message: exists
        ? 'This address is already subscribed to Frontier Stack Journal dispatches.'
        : 'Subscription confirmed. Welcome to Frontier Stack Journal.'
    });
  });

  // Speaker Expression of Interest (POST)
  app.post('/api/eoi/speaker', (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 200).toLowerCase();
    const organization = sanitizeText(body.organization, 160);
    const role = sanitizeText(body.role, 120);
    const preferredCity = sanitizeText(body.preferredCity, 80);
    const format = sanitizeText(body.format, 80);
    const talkTitle = sanitizeText(body.talkTitle, 200);
    const abstract = sanitizeText(body.abstract, 1500);
    const links = sanitizeText(body.links, 400);

    if (!name || !isValidEmail(email) || !organization || !preferredCity || !talkTitle || !abstract) {
      res.status(400).json({
        ok: false,
        error: 'Please complete your name, valid email, organization, city, proposed title, and session abstract.'
      });
      return;
    }

    const submissions = readJsonFile<SpeakerEOI[]>(SPEAKER_EOI_FILE, []);
    const record: SpeakerEOI = {
      id: crypto.randomUUID(),
      name,
      email,
      organization,
      role,
      preferredCity,
      format: format || (preferredCity === 'St. Moritz' ? 'Roundtable Intervention' : 'Summit Technical Talk'),
      talkTitle,
      abstract,
      links,
      createdAt: new Date().toISOString()
    };
    submissions.push(record);
    writeJsonFile(SPEAKER_EOI_FILE, submissions);

    res.json({
      ok: true,
      id: record.id,
      message: `Speaker expression of interest received for ${preferredCity}. Our editorial committee also monitors Frontierstack@proton.me.`
    });
  });

  // Sponsor Expression of Interest (POST)
  app.post('/api/eoi/sponsor', (req: Request, res: Response) => {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 200).toLowerCase();
    const organization = sanitizeText(body.organization, 160);
    const role = sanitizeText(body.role, 120);
    const preferredCity = sanitizeText(body.preferredCity, 80);
    const interestTier = sanitizeText(body.interestTier, 120);
    const notes = sanitizeText(body.notes, 1500);

    if (!name || !isValidEmail(email) || !organization || !preferredCity || !interestTier) {
      res.status(400).json({
        ok: false,
        error: 'Please complete your name, valid email, organization, city focus, and sponsorship interest.'
      });
      return;
    }

    const submissions = readJsonFile<SponsorEOI[]>(SPONSOR_EOI_FILE, []);
    const record: SponsorEOI = {
      id: crypto.randomUUID(),
      name,
      email,
      organization,
      role,
      preferredCity,
      interestTier,
      notes,
      createdAt: new Date().toISOString()
    };
    submissions.push(record);
    writeJsonFile(SPONSOR_EOI_FILE, submissions);

    res.json({
      ok: true,
      id: record.id,
      message: `Sponsor inquiry logged for ${preferredCity}. You may also write directly to Frontierstack@proton.me.`
    });
  });

  // Allowlisted artifact download route (not linked on public reader pages)
  const ARTIFACT_DOWNLOAD_TYPES: Record<string, string> = {
    'actionable-opportunities-directory.pdf': 'application/pdf',
    'frontier-stack-summit-brochure.pdf': 'application/pdf',
    '100-prospective-summit-sponsors.csv': 'text/csv; charset=utf-8',
    '100-prospective-summit-sponsors.pdf': 'application/pdf',
    'execution-schedule-dec9-feb27.md': 'text/markdown; charset=utf-8',
    'execution-schedule-dec9-feb27.pdf': 'application/pdf',
    'luma-and-mailchimp-kit.md': 'text/markdown; charset=utf-8'
  };
  const bundleDir = path.resolve(ROOT_DIR, 'artifacts-bundle');

  app.get('/downloads/:filename', (req: Request, res: Response) => {
    const rawName = typeof req.params.filename === 'string' ? req.params.filename : '';
    const contentType = Object.prototype.hasOwnProperty.call(ARTIFACT_DOWNLOAD_TYPES, rawName)
      ? ARTIFACT_DOWNLOAD_TYPES[rawName]
      : null;

    if (!contentType) {
      res.status(404).json({ error: 'Requested artifact not found.' });
      return;
    }

    const resolvedPath = path.resolve(bundleDir, rawName);
    if (!resolvedPath.startsWith(bundleDir + path.sep) || !fs.existsSync(resolvedPath)) {
      res.status(404).json({ error: 'Artifact file unavailable.' });
      return;
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${rawName}"`);
    res.sendFile(resolvedPath);
  });

  // Periodic background scraper (every 6 hours) to keep opportunities continuously updated
  setInterval(() => {
    void runLiveScrape().catch(() => {
      // Non-fatal background refresh error
    });
  }, 6 * 60 * 60 * 1000);

  const distDir = path.join(ROOT_DIR, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const useViteDev = process.env.NODE_ENV === 'development' || !fs.existsSync(distIndex);

  if (useViteDev) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get(/^(?!\/(api|downloads)\b).*/, (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Frontier Stack Journal server listening on http://0.0.0.0:${PORT}`);
    // Trigger initial non-blocking background scrape if store is empty
    const current = readJsonFile<LiveFeedStore>(LIVE_OPPS_FILE, {
      lastScrapedAt: null,
      lastError: null,
      sourcesScanned: [],
      items: []
    });
    if (current.items.length === 0) {
      void runLiveScrape().catch(() => {
        // Non-fatal startup scrape error
      });
    }
  });
}

void startServer();

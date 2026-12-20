import { getCollection } from 'astro:content';

/** All published articles, newest first. Drafts are dropped in production builds. */
export async function getPublishedArticles() {
  const articles = await getCollection('articles', ({ data }: { data: { draft: boolean } }) => {
    return import.meta.env.PROD ? data.draft === false : true;
  });

  const rank = { High: 0, Medium: 1, Low: 2 };
  return articles.sort((a, b) =>
    b.data.date.valueOf() - a.data.date.valueOf() ||
    rank[a.data.priority] - rank[b.data.priority] ||
    a.id.localeCompare(b.id),
  );
}

/** "2026-08-17" — the UTC day key used for grouping and for day-page URLs. */
export function dayKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

/**
 * Articles bucketed into one entry per day, newest day first. Each day keeps the
 * publication order, with higher-priority stories first for tied timestamps.
 */
export function groupByDay<T extends { data: { date: Date } }>(articles: T[]) {
  const byDay = new Map<string, T[]>();

  for (const article of articles) {
    const key = dayKey(article.data.date);
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key)!.push(article);
  }

  return [...byDay.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([key, items]) => ({ key, date: items[0].data.date, articles: items }));
}

/** "August 17, 2026" — formatted in UTC so the date never drifts a day. */
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** "Aug 17" — the compact form used in the archive list. */
export function formatShortDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/** "techcrunch.com" — falls back to the raw string if the URL will not parse. */
export function sourceHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

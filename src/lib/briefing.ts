import type { CollectionEntry } from 'astro:content';
import { getPublishedArticles, groupByDay } from './articles';

type Article = CollectionEntry<'articles'>;

/** Splits prose into whole sentences. */
export const sentences = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-Z0-9'"‘“$])/);

export async function getEditions() {
  const days = groupByDay(await getPublishedArticles());
  return days.map(({ key, date, articles }, i) => ({
    key, date,
    older: days[i + 1]?.key,
    newer: days[i - 1]?.key,
    stories: articles.map((article) => ({
      article,
      headline: article.data.suggestedTitles[0]?.trim() || article.data.title,
      art: artwork(article),
    })),
  }));
}

export type Edition = Awaited<ReturnType<typeof getEditions>>[number];

// Local editorial illustrations. The two product-specific images only match
// those products. General topics can be reused as new editions arrive.
function artwork({ data: { title, company } }: Article) {
  if (/lovable/i.test(title)) return 'code';
  if (/chatgpt/i.test(title) && /apple watch/i.test(title)) return 'watch';
  if (/voice|dictat|speech|audio|podcast|transcri|talking|speak/i.test(title)) return 'mic';
  if (/video|camera|film|photo|image|youtube/i.test(title)) return 'video';
  if (/chip|gpu|nvidia|data center|hardware|open.weight/i.test(title)) return 'chip';
  if (/survey|report|business|job|worker|revenue|office|wall street/i.test(title)) return 'business';
  if (/agent|robot/i.test(title)) return 'robot';
  if (company === 'Anthropic') return 'robot';
  if (company === 'OpenAI' || company === 'Open Source') return 'chip';
  return 'world';
}

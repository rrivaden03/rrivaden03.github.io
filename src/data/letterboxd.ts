/**
 * Latest film from Romina's public Letterboxd RSS feed, fetched once at build time.
 * Returns null if the feed is unreachable or changes shape; the Watching card
 * then falls back to `site.now.watching` in content.ts, so a build never fails on it.
 */
const FEED = 'https://letterboxd.com/rrivaden03/rss/';

export interface LastWatched {
  title: string;
  year: string;
  rating: number | null; // 0.5 – 5, or null if unrated
  watched: string;       // YYYY-MM-DD
  url: string;
}

const decode = (s: string) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
   .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
   .replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
   .replace(/&amp;/g, '&')
   .trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

let cached: Promise<LastWatched | null> | undefined;

export function getLastWatched(): Promise<LastWatched | null> {
  cached ??= (async () => {
    try {
      const res = await fetch(FEED, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      // Lists also appear in the feed; only diary entries carry a film title.
      for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
        const title = tag(item, 'letterboxd:filmTitle');
        if (!title) continue;
        const rating = parseFloat(tag(item, 'letterboxd:memberRating'));
        return {
          title,
          year: tag(item, 'letterboxd:filmYear'),
          rating: Number.isFinite(rating) ? rating : null,
          watched: tag(item, 'letterboxd:watchedDate'),
          url: tag(item, 'link'),
        };
      }
      throw new Error('no films in feed');
    } catch (err) {
      console.warn(`[letterboxd] using content.ts fallback: ${(err as Error).message}`);
      return null;
    }
  })();
  return cached;
}

/** 4.5 -> "★★★★½" */
export const stars = (rating: number) => '★'.repeat(Math.floor(rating)) + (rating % 1 ? '½' : '');

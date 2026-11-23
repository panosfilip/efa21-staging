import { getCollection, type CollectionEntry } from 'astro:content';
import { localImage } from './images';
import defaultCover from '../../assets/images/brand/post-default.png';

export type Post = CollectionEntry<'posts'>;

export const categoryLabels: Record<string, string> = {
  announcements: 'Ανακοινώσεις',
  news: 'Νέα',
  articles: 'Άρθρα',
  laws: 'Νομοθεσία',
  'professional-rights': 'Επαγγελματικά δικαιώματα',
};

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postHref = (post: Post) => `/enimerosi/${post.id.replace(/^\d{4}-\d{2}-\d{2}-/, '')}/`;

export const primaryCategory = (post: Post) => {
  const slug = post.data.categories[0]?.slug;
  return slug ? (categoryLabels[slug] ?? post.data.categories[0]?.label ?? slug) : 'Ενημέρωση';
};

/** Every category label of the post, for its tags (the primary one first). */
export const postCategories = (post: Post) =>
  post.data.categories.length
    ? post.data.categories.map((c) => categoryLabels[c.slug] ?? c.label ?? c.slug)
    : ['Ενημέρωση'];

const dateFormat = new Intl.DateTimeFormat('el-GR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Europe/Athens',
});
export const formatDate = (date: Date) => dateFormat.format(date);

/**
 * Titles on the old site were often typed in capitals or prefixed with the
 * source domain. Keep the wording; drop a leading pasted domain ("www.lifo.gr …"),
 * a trailing pasted source ("…Πηγή: https://w") and tidy the whitespace.
 */
export const cleanTitle = (title: string) =>
  title
    .replace(/^\s*(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+\/?\S*\s+/i, '')
    .replace(/\s*Πηγή:\s*https?:\/\/\S*\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

/** Holiday greetings: kept in the archive, left off the homepage. */
export const isGreeting = (post: Post) => /εύχετ|Χρόνια πολλά|Πάσχα|Καλή Χρονιά/i.test(post.data.title);


/** Below this width a Wix cover is a pasted logo or icon, not a photograph. */
const MIN_COVER_WIDTH = 400;
/** Wider than this, a cover is a text banner that a 3:2 crop would cut. */
const MAX_COVER_RATIO = 2.2;

/**
 * The post's featured image for lists: its cover from the local originals, or
 * the white ΕΦΑ 21 logo over "ΑΝΑΚΟΙΝΩΣΗ", on transparent (`assets/images/brand/post-default.png`,
 * the frame's background shows through) when it has
 * none, or its cover is a logo, an icon or a text banner rather than a photo.
 */
export const postCover = (post: Post) => {
  const cover = localImage(post.data.cover?.url);
  const usable =
    cover &&
    cover.width >= MIN_COVER_WIDTH &&
    cover.width / cover.height <= MAX_COVER_RATIO &&
    // The old ΕΦΑ 21 logo itself (indigo on transparent), not a photograph.
    !post.data.cover?.url.includes('140313_0c7a98266d284a07a54b0b07b6222ffb');
  return usable
    ? { src: cover, isDefault: false }
    : { src: defaultCover, isDefault: true };
};

/**
 * A plain-text summary of the post, built from its body. The crawled `excerpt`
 * in the frontmatter was cut at a fixed length (often mid-word) and ran list
 * lines together, so it is only the fallback. Skips headings, images, links on
 * their own, pasted URLs and the crawler's attachment notes; joins lines into
 * sentences; cuts at a word boundary and marks the cut.
 */
export const postExcerpt = (post: Post, max = 200) => {
  const blocks = (post.body ?? '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/\n\s*\n/)
    .map((block) =>
      block
        .split('\n')
        .map((line) => line.replace(/^\s*(?:[-*+]|\d+\.)\s+/, '').replace(/^\s*>\s?/, ''))
        .join(' ')
        .trim(),
    )
    .filter(
      (block) =>
        block &&
        !/^#/.test(block) &&
        !/^!\[/.test(block) &&
        !/(Attached document|Extraction note|Συνημμένο αρχείο)/.test(block),
    )
    .map((block) =>
      block
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]+>/g, '')
        .replace(/(?:https?:\/\/|www\.)\S+/g, '')
        .replace(/(\*{1,3}|_{1,3})(?=\S)|(?<=\S)(\*{1,3}|_{1,3})/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((block) => /[\p{L}\d]/u.test(block));

  let text = '';
  for (const block of blocks) {
    if (!text) text = block;
    else if (/[.;!…:»"]$/.test(text) || /^\p{Ll}/u.test(block)) text += ` ${block}`;
    else text += `. ${block}`;
    if (text.length > max) break;
  }
  if (!text) text = (post.data.excerpt ?? '').replace(/(?:https?:\/\/|www\.)\S+/g, '').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:·–&-]+$/, '')}…`;
};

import { getCollection } from 'astro:content';
import { getPosts, type Post } from './posts';

/**
 * The views of Ενημέρωση. The old site had one listing page per feed
 * (content/pages/{anakoinwseis,arthra-nea,dhmosieumata}.md); each lists its
 * posts as links ending in the post's `original_slug`. A post belongs to a view
 * if the old listing page lists it OR one of its frontmatter categories matches.
 * Category data is incomplete (FINDINGS.md, Gaps 3): posts that fit no view
 * appear only under Όλα — nothing is guessed here.
 */
export type SectionKey = 'all' | 'anakoinoseis' | 'arthra-nea' | 'dimosieumata';

interface Section {
  key: SectionKey;
  label: string;
  href: string;
  /** Page title (h1). */
  title: string;
  description: string;
  /** id of the old listing page in the `pages` collection. */
  listing?: string;
  /** Frontmatter category slugs that also place a post here. */
  categories: string[];
}

export const sections: Section[] = [
  {
    key: 'all',
    label: 'Όλα',
    href: '/enimerosi/',
    title: 'Ενημέρωση',
    description: 'Όλες οι δημοσιεύσεις της ΕΦΑ 21: ανακοινώσεις, άρθρα, νέα και δημοσιεύματα.',
    categories: [],
  },
  {
    key: 'anakoinoseis',
    label: 'Ανακοινώσεις',
    href: '/enimerosi/anakoinoseis/',
    title: 'Ανακοινώσεις',
    description: 'Οι ανακοινώσεις της ΕΦΑ 21.',
    listing: 'anakoinwseis',
    categories: ['announcements', 'news'],
  },
  {
    key: 'arthra-nea',
    label: 'Άρθρα και νέα',
    href: '/enimerosi/arthra-nea/',
    title: 'Άρθρα και νέα',
    description: 'Άρθρα και νέα για τον κλάδο της φύλαξης αρχαιοτήτων.',
    listing: 'arthra-nea',
    categories: ['articles'],
  },
  {
    key: 'dimosieumata',
    label: 'Δημοσιεύματα',
    href: '/enimerosi/dimosieumata/',
    title: 'Δημοσιεύματα',
    description: 'Δημοσιεύματα του Τύπου για μουσεία, μνημεία και αρχαιολογικούς χώρους.',
    listing: 'dhmosieumata',
    categories: [],
  },
];

export const sectionNavItems = sections.map(({ label, href }) => ({ label, href }));

const normalise = (slug: string) => {
  let s = slug;
  try {
    s = decodeURIComponent(slug);
  } catch {
    // keep the raw value
  }
  return s.normalize('NFC').toLowerCase();
};

/** `original_slug`s linked from an old listing page (…/post/<slug>). */
function listedSlugs(body: string | undefined): Set<string> {
  const slugs = new Set<string>();
  for (const match of (body ?? '').matchAll(/\/post\/([^)\s"<>]+)/g)) slugs.add(normalise(match[1]));
  return slugs;
}

let listings: Promise<Map<string, Set<string>>> | undefined;
const getListings = () =>
  (listings ??= getCollection('pages').then(
    (pages) => new Map(pages.map((page) => [page.id, listedSlugs(page.body)])),
  ));

function belongs(post: Post, section: Section, listed: Set<string> | undefined) {
  if (section.key === 'all') return true;
  const slug = post.data.original_slug;
  if (slug && listed?.has(normalise(slug))) return true;
  return post.data.categories.some((c) => section.categories.includes(c.slug));
}

export const getSection = (key: SectionKey) => sections.find((s) => s.key === key)!;

/** Posts of one view, newest first. */
export async function getSectionPosts(key: SectionKey): Promise<Post[]> {
  const section = getSection(key);
  const [posts, lists] = await Promise.all([getPosts(), getListings()]);
  return posts.filter((post) => belongs(post, section, section.listing ? lists.get(section.listing) : undefined));
}

/** Posts that appear only under Όλα (no category view claims them). */
export async function getUnsectionedPosts(): Promise<Post[]> {
  const [posts, lists] = await Promise.all([getPosts(), getListings()]);
  const views = sections.filter((s) => s.key !== 'all');
  return posts.filter((post) => !views.some((s) => belongs(post, s, s.listing ? lists.get(s.listing) : undefined)));
}

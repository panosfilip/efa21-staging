import type { APIRoute } from 'astro';
import { getPosts, postHref, cleanTitle, primaryCategory, postExcerpt } from '../../lib/posts';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');


export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('http://localhost:4321');
  const posts = await getPosts();
  const feedUrl = new URL('/enimerosi/rss.xml', base).href;

  const items = posts.map((post) => {
    const link = new URL(postHref(post), base).href;
    const description = postExcerpt(post, 300);
    return [
      '    <item>',
      `      <title>${escape(cleanTitle(post.data.title))}</title>`,
      `      <link>${escape(link)}</link>`,
      `      <guid isPermaLink="true">${escape(link)}</guid>`,
      `      <pubDate>${post.data.date.toUTCString()}</pubDate>`,
      post.data.categories.length ? `      <category>${escape(primaryCategory(post))}</category>` : '',
      description ? `      <description>${escape(description)}</description>` : '',
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ΕΦΑ 21 · Ενημέρωση</title>
    <link>${escape(new URL('/enimerosi/', base).href)}</link>
    <description>Ανακοινώσεις, άρθρα και νέα της Ένωσης Φυλάκων Αρχαιοτήτων 2021.</description>
    <language>el</language>
    <atom:link href="${escape(feedUrl)}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>\n` : ''}${items.join('\n')}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

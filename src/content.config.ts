import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const category = z.union([
  z.object({ slug: z.string(), label: z.string().optional() }),
  z.string().transform((slug) => ({ slug, label: undefined as string | undefined })),
]);

const media = z.object({ url: z.string(), alt: z.string().nullish() });
const document = z.object({ label: z.string().nullish(), url: z.string().nullish() });

/** Blog posts migrated from the Wix site (content/posts). */
const posts = defineCollection({
  loader: glob({ base: './content/posts', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().nullish(),
    author: z.string().nullish(),
    categories: z.array(category).default([]),
    source_url: z.string().nullish(),
    original_slug: z.string().nullish(),
    cover: media.nullish(),
    images: z.array(z.union([z.string(), media])).default([]),
    documents: z.array(document).default([]),
    external_source: z.string().nullish(),
    excerpt: z.string().nullish(),
    note: z.string().nullish(),
  }),
});

/** Static page copy migrated from the Wix site (content/pages). */
const pages = defineCollection({
  loader: glob({ base: './content/pages', pattern: '[^_]*.md' }),
  schema: z
    .object({
      title: z.string(),
      slug: z.string().nullish(),
      source_url: z.string().nullish(),
      meta_description: z.string().nullish(),
    })
    .passthrough(),
});

export const collections = { posts, pages };

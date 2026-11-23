import type { ImageMetadata } from 'astro';

// Every image crawled from the Wix site, keyed by its file name on disk.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../../assets/images/original/*.{jpg,jpeg,png,gif,webp}',
  { eager: true },
);

const byName = new Map<string, ImageMetadata>(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!, mod.default]),
);

/**
 * Resolve a `static.wixstatic.com/media/…` URL (as stored in content
 * frontmatter) or a bare file name to the locally stored original.
 */
export function localImage(ref: string | null | undefined): ImageMetadata | undefined {
  if (!ref) return undefined;
  const name = decodeURIComponent(ref.split('/').pop() ?? '').replace('~', '_');
  return byName.get(name);
}

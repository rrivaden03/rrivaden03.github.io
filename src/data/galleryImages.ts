import type { ImageMetadata } from 'astro';

/**
 * Gallery photos live in src/assets/gallery so Astro can resize and re-encode them.
 * content.ts keeps referring to them as '/gallery/<file>.jpg'; this maps that key to the asset.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.{jpg,jpeg,png,webp}', { eager: true });

const byName = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!, mod.default])
);

export function galleryImage(src: string): ImageMetadata {
  const name = src.split('/').pop()!;
  const img = byName.get(name);
  if (!img) throw new Error(`Gallery image not found in src/assets/gallery: ${name}`);
  return img;
}

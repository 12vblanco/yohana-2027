import siteJson from './site.json';
import mediaJson from './media.json';
import type { MediaEntry, SiteContent } from './types';

// Typed assignment (not a cast): tsc fails the build if site.json drifts from SiteContent.
export const site: SiteContent = siteJson;
const media = mediaJson as Record<string, MediaEntry>;

/** Local responsive sources for a Wix media URI, or null if the asset is unavailable. */
export function resolveMedia(uri: string) {
  const entry = media[uri];
  if (!entry) return null;
  const file = (w: number) => `/media/${entry.id}-${w}.webp`;
  const largest = entry.widths[entry.widths.length - 1];
  return {
    ...entry,
    src: file(largest),
    srcSet: entry.widths.map((w) => `${file(w)} ${w}w`).join(', '),
    /** URL of the smallest generated width >= `min` (or the largest available). */
    url: (min: number) => file(entry.widths.find((w) => w >= min) ?? largest),
  };
}

export const videoSrc = (id: string) => ({
  src: `/media/video/${id}.mp4`,
  poster: `/media/video/${id}-poster.webp`,
});

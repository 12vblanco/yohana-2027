/** Wix media URI, e.g. "ff0023_<id>~mv2.jpg". Resolved to local files via media.json. */
export type MediaUri = string;

export interface Link {
  label: string;
  href: string;
}

export interface Callout {
  title: string;
  body: string;
}

export interface GalleryItem {
  src: MediaUri;
  w: number;
  h: number;
  title: string;
  description: string;
}

export interface PhotoItem {
  src: MediaUri;
  w: number;
  h: number;
  alt: string;
}

export interface OutlineNode {
  text: string;
  children?: OutlineNode[];
}

export interface Talk {
  title: string;
  image: MediaUri;
  host: string;
  hostLabel: string;
  outline: OutlineNode[];
}

export interface Article {
  src: MediaUri;
  w: number;
  h: number;
  title: string;
  description: string;
  href: string;
}

export interface Video {
  youtubeId: string;
  title: string;
}

export interface SiteContent {
  /** instagram: empty string = icon shown without a link (profile not live yet) */
  meta: { title: string; description: string; name: string; /** reversed + base64, see src/lib/email.ts */ emailObfuscated: string; instagram: string };
  nav: { id: string; label: string }[];
  hero: { intro: string; headline: string; video: string };
  about: {
    heading: string;
    callout: Callout;
    photo: { src: MediaUri; alt: string };
    paragraphs: string[];
    links: { itp: Link; napier: Link; portfolio: Link };
  };
  exhibitionDesign: {
    heading: string;
    floorPlans: { heading: string; items: GalleryItem[] };
    callout: Callout;
    concepts: { heading: string; items: GalleryItem[] };
    recent: { heading: string; items: GalleryItem[] };
    portfolio: Link;
  };
  mediaProduction: {
    heading: string;
    callout: Callout;
    designLayout: { heading: string; galleries: GalleryItem[][] };
    videos: { heading: string; items: Video[] };
    photography: { heading: string; items: PhotoItem[] };
  };
  talks: { heading: string; callout: Callout; items: Talk[] };
  blogs: { heading: string; items: Article[] };
  caseStudy: {
    heading: string;
    subtitle: string;
    abstract: string;
    image: { src: MediaUri; alt: string };
    button: { label: string; subject: string };
  };
  contact: { heading: string; background: MediaUri };
  footer: { copyright: string; notice: string };
}

export interface MediaEntry {
  id: string;
  width: number;
  height: number;
  widths: number[];
  placeholder: string;
}

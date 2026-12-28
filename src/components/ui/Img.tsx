import type { CSSProperties } from 'react';
import { resolveMedia } from '../../content';

interface Props {
  uri: string;
  alt: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  eager?: boolean;
  /** object-fit; defaults to cover */
  fit?: 'cover' | 'contain';
}

/** Responsive, lazy WebP image with a blurred placeholder. Renders nothing if the asset is missing. */
export function Img({ uri, alt, sizes = '100vw', className, style, eager, fit = 'cover' }: Props) {
  const m = resolveMedia(uri);
  if (!m) return null;
  return (
    <img
      src={m.src}
      srcSet={m.srcSet}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      onLoad={(e) => (e.currentTarget.style.backgroundImage = 'none')}
      style={{
        objectFit: fit,
        backgroundImage: `url(${m.placeholder})`,
        backgroundSize: 'cover',
        ...style,
      }}
    />
  );
}

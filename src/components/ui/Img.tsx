import { useEffect, useRef } from 'react';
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
  const ref = useRef<HTMLImageElement>(null);
  // prerendered images can finish loading before hydration, when onLoad has no listener yet
  useEffect(() => {
    if (ref.current?.complete) ref.current.style.backgroundImage = 'none';
  }, []);
  if (!m) return null;
  return (
    <img
      ref={ref}
      src={m.src}
      srcSet={m.srcSet}
      sizes={sizes}
      width={m.width}
      height={m.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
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

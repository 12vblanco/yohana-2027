import { useEffect, useState } from 'react';
import type { GalleryItem } from '../../content/types';
import { useMotionPaused } from '../../lib/motion';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './Slideshow.module.css';

interface Props {
  items: GalleryItem[];
  label: string;
  /** autoplay interval in ms; 0 disables */
  interval?: number;
  fit?: 'cover' | 'contain';
  className?: string;
}

/** Crossfading slideshow with caption overlay (replaces Wix "Slideshow Gallery"). */
export function Slideshow({ items, label, interval = 5000, fit = 'cover', className = '' }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const n = items.length;
  const motionPaused = useMotionPaused();
  const rotating = !!interval && n > 1 && !paused && !motionPaused && lightbox === null;

  useEffect(() => {
    if (!rotating) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % n), interval);
    return () => window.clearInterval(t);
  }, [rotating, interval, n]);

  return (
    <div
      className={`${styles.show} ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={styles.frame}>
        {items.map((it, idx) => (
          <button
            key={`${it.src}-${idx}`}
            className={styles.slide}
            data-active={idx === i}
            onClick={() => setLightbox(idx)}
            tabIndex={idx === i ? 0 : -1}
            aria-hidden={idx !== i}
            aria-label={`Open ${it.title} (${idx + 1} of ${n})`}
          >
            <Img uri={it.src} alt="" fit={fit} sizes="(max-width: 980px) 100vw, 824px" className={styles.image} />
          </button>
        ))}
        {n > 1 && (
          <>
            <button className={`${styles.arrow} ${styles.prev}`} onClick={() => setI((i - 1 + n) % n)} aria-label={`Previous slide: ${label}`}>
              <Chevron dir="left" />
            </button>
            <button className={`${styles.arrow} ${styles.next}`} onClick={() => setI((i + 1) % n)} aria-label={`Next slide: ${label}`}>
              <Chevron dir="right" />
            </button>
            <span className={styles.counter} aria-hidden="true">
              {i + 1}/{n}
            </span>
          </>
        )}
      </div>
      {/* every caption sits in the same grid cell, so the block is as tall as the longest one and never jumps between slides */}
      {/* announced only when the visitor changes slide, not on every automatic turn */}
      <div className={styles.captions} aria-live={rotating ? 'off' : 'polite'}>
        {items.map((it, idx) => (
          <div key={`${it.src}-${idx}`} className={styles.caption} data-active={idx === i} aria-hidden={idx !== i}>
            <strong className={styles.captionTitle}>{it.title}</strong>
            {it.description && <p className={styles.captionText}>{it.description}</p>}
          </div>
        ))}
      </div>
      <Lightbox
        items={items.map((it) => ({ uri: it.src, alt: it.title, title: it.title, description: it.description }))}
        index={lightbox}
        onChange={setLightbox}
      />
    </div>
  );
}

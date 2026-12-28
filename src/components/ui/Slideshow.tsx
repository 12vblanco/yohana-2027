import { useEffect, useState } from 'react';
import type { GalleryItem } from '../../content/types';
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

  useEffect(() => {
    if (!interval || paused || lightbox !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % n), interval);
    return () => window.clearInterval(t);
  }, [interval, paused, lightbox, n]);

  const item = items[i];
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
            aria-label={`Open ${it.title}`}
          >
            <Img uri={it.src} alt={it.title} fit={fit} sizes="(max-width: 980px) 100vw, 824px" className={styles.image} />
          </button>
        ))}
        <div className={styles.caption} aria-live="polite">
          <strong className={styles.captionTitle}>{item.title}</strong>
          {item.description && <p className={styles.captionText}>{item.description}</p>}
        </div>
      </div>
      {n > 1 && (
        <>
          <button className={`${styles.arrow} ${styles.prev}`} onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide">
            <Chevron dir="left" />
          </button>
          <button className={`${styles.arrow} ${styles.next}`} onClick={() => setI((i + 1) % n)} aria-label="Next slide">
            <Chevron dir="right" />
          </button>
          <span className={styles.counter}>
            {i + 1}/{n}
          </span>
        </>
      )}
      <Lightbox
        items={items.map((it) => ({ uri: it.src, alt: it.title, title: it.title, description: it.description }))}
        index={lightbox}
        onChange={setLightbox}
      />
    </div>
  );
}

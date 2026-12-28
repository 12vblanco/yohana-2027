import { useState } from 'react';
import type { GalleryItem } from '../../content/types';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './Carousel3D.module.css';

/** Cover-flow carousel (replaces Wix "3D Carousel"). Click the centre slide to open it with its caption. */
export function Carousel3D({ items, label }: { items: GalleryItem[]; label: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const n = items.length;

  // signed distance from the active slide, wrapped around
  const offset = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className={styles.track}>
        {items.map((item, i) => {
          const d = offset(i);
          const abs = Math.abs(d);
          const hidden = abs > 2;
          return (
            <button
              key={`${item.src}-${i}`}
              className={styles.slide}
              style={{
                transform: `translateX(${d * 34}%) scale(${1 - abs * 0.18}) rotateY(${d * -18}deg)`,
                zIndex: 10 - abs,
                opacity: hidden ? 0 : 1,
                pointerEvents: hidden ? 'none' : 'auto',
              }}
              onClick={() => (d === 0 ? setLightbox(i) : setActive(i))}
              aria-label={d === 0 ? `Open ${item.title}` : `Show ${item.title}`}
              tabIndex={hidden ? -1 : 0}
            >
              <Img uri={item.src} alt={item.title} sizes="(max-width: 980px) 70vw, 420px" />
            </button>
          );
        })}
      </div>
      <button className={`${styles.arrow} ${styles.prev}`} onClick={() => setActive((active - 1 + n) % n)} aria-label="Previous">
        <Chevron dir="left" />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={() => setActive((active + 1) % n)} aria-label="Next">
        <Chevron dir="right" />
      </button>
      <p className={styles.caption} aria-live="polite">
        {items[active].title}
      </p>
      <Lightbox
        items={items.map((it) => ({ uri: it.src, alt: it.title, title: it.title, description: it.description }))}
        index={lightbox}
        onChange={(i) => {
          setLightbox(i);
          if (i !== null) setActive(i);
        }}
      />
    </div>
  );
}

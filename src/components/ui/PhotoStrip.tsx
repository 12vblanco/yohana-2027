import { useRef, useState } from 'react';
import type { PhotoItem } from '../../content/types';
import { resolveMedia } from '../../content';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './PhotoStrip.module.css';

/** Horizontally scrolling two-row collage (replaces Wix Pro Gallery slider). */
export function PhotoStrip({ items }: { items: PhotoItem[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useRef<HTMLUListElement>(null);
  const available = items.filter((p) => resolveMedia(p.src));
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <div className={styles.wrap}>
      <ul className={styles.strip} ref={ref}>
        {available.map((p, i) => {
          const ratio = p.w / p.h;
          // tall/very wide images span both rows, the rest share columns
          const span = ratio < 0.9 ? 2 : 1;
          return (
            <li key={p.src} className={styles.item} style={{ gridRow: `span ${span}`, aspectRatio: span === 2 ? `${ratio}` : `${Math.min(Math.max(ratio, 1), 1.8)}` }}>
              <button onClick={() => setLightbox(i)} aria-label={p.alt ? `Open photo: ${p.alt}` : 'Open photo'}>
                <Img uri={p.src} alt={p.alt} sizes="400px" />
                {p.alt && <span className={styles.label}>{p.alt}</span>}
              </button>
            </li>
          );
        })}
      </ul>
      <button className={`${styles.arrow} ${styles.prev}`} onClick={() => scroll(-1)} aria-label="Scroll photos left">
        <Chevron dir="left" />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={() => scroll(1)} aria-label="Scroll photos right">
        <Chevron dir="right" />
      </button>
      <Lightbox items={available.map((p) => ({ uri: p.src, alt: p.alt, description: p.alt }))} index={lightbox} onChange={setLightbox} />
    </div>
  );
}

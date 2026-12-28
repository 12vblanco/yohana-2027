import { useEffect, useMemo, useRef, useState } from 'react';
import type { PhotoItem } from '../../content/types';
import { resolveMedia } from '../../content';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './PhotoStrip.module.css';

const LANES = 2;
const SPEED = 28; // px per second
const NUDGE_MS = 700;

/**
 * Endless photo ribbon (replaces Wix Pro Gallery slider): a horizontal masonry of two lanes, every photo
 * at its own aspect ratio, drifting slowly left on a loop. Pauses on hover/focus; arrows nudge it; click opens the lightbox.
 */
export function PhotoStrip({ items }: { items: PhotoItem[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const available = useMemo(() => items.filter((p) => resolveMedia(p.src)), [items]);

  // greedy masonry: each photo goes to the lane that is currently shortest (widths in row-height units)
  const lanes = useMemo(() => {
    const out = Array.from({ length: LANES }, () => ({ width: 0, photos: [] as { p: PhotoItem; i: number }[] }));
    available.forEach((p, i) => {
      const lane = out.reduce((a, b) => (b.width < a.width ? b : a));
      lane.photos.push({ p, i });
      lane.width += p.w / p.h;
    });
    return out;
  }, [available]);

  const wrap = useRef<HTMLDivElement>(null);
  const laneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const offset = useRef(0);
  const paused = useRef(false);
  const nudge = useRef<{ from: number; to: number; start: number } | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = performance.now();
    let inView = false;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { rootMargin: '100px' });
    if (wrap.current) io.observe(wrap.current);
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      if (!inView) {
        frame = requestAnimationFrame(tick);
        return;
      }
      if (nudge.current) {
        const { from, to, start } = nudge.current;
        const t = Math.min((now - start) / NUDGE_MS, 1);
        offset.current = from + (to - from) * (1 - Math.pow(1 - t, 3));
        if (t === 1) nudge.current = null;
      } else if (!reduce && !paused.current && lightbox === null) {
        offset.current += SPEED * dt;
      }
      for (const lane of laneRefs.current) {
        if (!lane) continue;
        // each lane holds two copies of its photos: wrap at the width of one copy
        const loop = lane.scrollWidth / 2;
        const x = ((offset.current % loop) + loop) % loop;
        lane.style.transform = `translate3d(${-x}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [lightbox]);

  const step = (dir: 1 | -1) => {
    nudge.current = { from: offset.current, to: offset.current + dir * window.innerWidth * 0.5, start: performance.now() };
  };

  return (
    <div
      ref={wrap}
      className={styles.wrap}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className={styles.viewport}>
        {lanes.map((lane, l) => (
          <div key={l} className={styles.lane} ref={(el) => void (laneRefs.current[l] = el)}>
            {[0, 1].map((copy) =>
              lane.photos.map(({ p, i }) => (
                <button
                  key={`${copy}-${p.src}`}
                  className={styles.item}
                  style={{ aspectRatio: `${p.w} / ${p.h}` }}
                  onClick={() => setLightbox(i)}
                  aria-label={p.alt ? `Open photo: ${p.alt}` : 'Open photo'}
                  aria-hidden={copy === 1 || undefined}
                  tabIndex={copy === 1 ? -1 : 0}
                >
                  <Img uri={p.src} alt={copy === 1 ? '' : p.alt} sizes="480px" className={styles.image} />
                  {p.alt && <span className={styles.label}>{p.alt}</span>}
                </button>
              )),
            )}
          </div>
        ))}
      </div>
      <button className={`${styles.arrow} ${styles.prev}`} onClick={() => step(-1)} aria-label="Scroll photos left">
        <Chevron dir="left" />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={() => step(1)} aria-label="Scroll photos right">
        <Chevron dir="right" />
      </button>
      <Lightbox items={available.map((p) => ({ uri: p.src, alt: p.alt, description: p.alt }))} index={lightbox} onChange={setLightbox} />
    </div>
  );
}

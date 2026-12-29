import { useEffect, useMemo, useRef, useState } from 'react';
import type { PhotoItem } from '../../content/types';
import { resolveMedia } from '../../content';
import { useMotionPaused } from '../../lib/motion';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './PhotoStrip.module.css';

const SPEED = 28; // px per second
const NUDGE_MS = 700;
const GAP = 0.0126; // gap as a fraction of the strip height (5px at 396px)

type Photo = { p: PhotoItem; i: number };
type Kind = 'single' | 'stack' | 'bigTop' | 'bigBottom';
interface Group {
  kind: Kind;
  photos: Photo[];
  /** group width in strip-height units; every photo inside keeps its own ratio and the group is exactly one strip high */
  w: number;
}

const ratio = ({ p }: Photo) => p.w / p.h;

// Collage layout (as the Wix Pro Gallery): columns of 1, 2 or 3 photos. Portraits stand alone;
// the rest cycle through stacked pairs and "one big + two small" blocks.
function buildGroups(photos: Photo[]): Group[] {
  const groups: Group[] = [];
  const cycle: Kind[] = ['bigTop', 'stack', 'bigBottom', 'stack'];
  let c = 0;
  let k = 0;
  while (k < photos.length) {
    const rest = photos.length - k;
    let kind: Kind = ratio(photos[k]) < 0.9 || rest === 1 ? 'single' : cycle[c++ % cycle.length];
    if ((kind === 'bigTop' || kind === 'bigBottom') && rest < 3) kind = 'stack';
    const take = kind === 'single' ? 1 : kind === 'stack' ? 2 : 3;
    const g = photos.slice(k, k + take);
    k += take;
    const r = g.map(ratio);
    let w: number;
    if (kind === 'single') w = r[0];
    else if (kind === 'stack') w = (1 - GAP) / (1 / r[0] + 1 / r[1]);
    else {
      // big photo (height h1) over/under a row of two (height 1 - GAP - h1), all sharing width w
      const pair = r[1] + r[2];
      const h1 = ((1 - GAP) * pair + GAP) / (r[0] + pair);
      w = r[0] * h1;
    }
    groups.push({ kind, photos: g, w });
  }
  return groups;
}

/**
 * Endless photo ribbon (replaces Wix Pro Gallery slider): a horizontal collage, every photo at its own
 * aspect ratio, drifting slowly left on a loop. Pauses on hover/focus; arrows nudge it; click opens the lightbox.
 */
export function PhotoStrip({ items, label }: { items: PhotoItem[]; label: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const available = useMemo(() => items.filter((p) => resolveMedia(p.src)), [items]);
  const groups = useMemo(() => buildGroups(available.map((p, i) => ({ p, i }))), [available]);

  const wrap = useRef<HTMLDivElement>(null);
  const lane = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const paused = useRef(false);
  const nudge = useRef<{ from: number; to: number; start: number } | null>(null);
  const motionPaused = useMotionPaused();
  const still = useRef(motionPaused);
  useEffect(() => {
    still.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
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
      } else if (!still.current && !paused.current && lightbox === null) {
        offset.current += SPEED * dt;
      }
      const el = lane.current;
      if (el) {
        // the lane holds two copies of the collage: wrap at the width of one copy
        const loop = el.scrollWidth / 2;
        const x = ((offset.current % loop) + loop) % loop;
        el.style.transform = `translate3d(${-x}px, 0, 0)`;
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
      role="region"
      aria-label={label}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className={styles.viewport}>
        <div className={styles.lane} ref={lane}>
          {[0, 1].map((copy) =>
            groups.map((g, gi) => {
              const photo = ({ p, i }: Photo, extra = '') => (
                <button
                  key={p.src}
                  className={`${styles.item} ${extra}`}
                  style={{ aspectRatio: `${p.w} / ${p.h}`, flexGrow: p.w / p.h }}
                  onClick={() => setLightbox(i)}
                  aria-label={p.alt ? `Open photo: ${p.alt}` : 'Open photo'}
                  aria-hidden={copy === 1 || undefined}
                  tabIndex={copy === 1 ? -1 : 0}
                >
                  <Img uri={p.src} alt="" sizes="480px" className={styles.image} />
                  {p.alt && (
                    <span className={styles.label} aria-hidden="true">
                      {p.alt}
                    </span>
                  )}
                </button>
              );
              const [a, b, c] = g.photos;
              const pair = (b: Photo, c: Photo) => (
                <div className={styles.pair}>
                  {photo(b, styles.pairItem)}
                  {photo(c, styles.pairItem)}
                </div>
              );
              return (
                <div key={`${copy}-${gi}`} className={`${styles.group} ${styles[g.kind]}`} style={{ width: `calc(var(--h) * ${g.w.toFixed(4)})` }}>
                  {g.kind === 'single' && photo(a)}
                  {g.kind === 'stack' && (
                    <>
                      {photo(a)}
                      {photo(b)}
                    </>
                  )}
                  {g.kind === 'bigTop' && (
                    <>
                      {photo(a)}
                      {pair(b, c)}
                    </>
                  )}
                  {g.kind === 'bigBottom' && (
                    <>
                      {pair(b, c)}
                      {photo(a)}
                    </>
                  )}
                </div>
              );
            }),
          )}
        </div>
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

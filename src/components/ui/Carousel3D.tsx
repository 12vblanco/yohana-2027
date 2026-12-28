import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { GalleryItem } from '../../content/types';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './Carousel3D.module.css';

/**
 * Cover-flow carousel (replaces Wix "3D Carousel"). Click the centre slide to open it with its caption.
 * Drag (mouse or touch) to scroll: slides follow the pointer and snap to the nearest one on release.
 * Auto-advances every few seconds; pauses while hovered, focused, dragged or open in the lightbox.
 */
const AUTOPLAY_MS = 3500;

// one shared clock for every carousel on the page, so they all turn on the same beat
const tickers = new Set<() => void>();
let clock = 0;
function onTick(fn: () => void) {
  tickers.add(fn);
  if (!clock) clock = window.setInterval(() => tickers.forEach((t) => t()), AUTOPLAY_MS);
  return () => {
    tickers.delete(fn);
    if (!tickers.size) {
      window.clearInterval(clock);
      clock = 0;
    }
  };
}

interface Props {
  items: GalleryItem[];
  label: string;
  /** autoplay direction: 1 = next slide comes in from the right (rotates left), -1 = rotates right */
  direction?: 1 | -1;
}

export function Carousel3D({ items, label, direction = 1 }: Props) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  // drag distance in slide steps (fractional), null when not dragging
  const [drag, setDrag] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (n < 2 || paused || drag !== null || lightbox !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return onTick(() => setActive((a) => (a + direction + n) % n));
  }, [n, paused, drag, lightbox, direction]);

  // signed (fractional while dragging) distance from the centre, wrapped around
  const offset = (i: number) => {
    let d = i - active + (drag ?? 0);
    d = ((((d + n / 2) % n) + n) % n) - n / 2;
    return d;
  };

  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.button !== 0 || n < 2) return;
    const startX = e.clientX;
    // one step = how far a neighbour sits from the centre (34% of a slide width)
    const step = (track.current?.querySelector<HTMLElement>('button')?.offsetWidth ?? 400) * 0.34;
    moved.current = false;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 5) moved.current = true;
      if (moved.current) setDrag(dx / step);
    };
    const up = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      const steps = moved.current ? Math.round(-(ev.clientX - startX) / step) : 0;
      setActive((a) => (((a + steps) % n) + n) % n);
      setDrag(null);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={track}
        className={`${styles.track} ${drag !== null ? styles.dragging : ''}`}
        onPointerDown={onPointerDown}
        onDragStart={(e) => e.preventDefault()}
      >
        {items.map((item, i) => {
          const d = offset(i);
          const abs = Math.abs(d);
          const hidden = abs > 2.5;
          return (
            <button
              key={`${item.src}-${i}`}
              className={styles.slide}
              style={{
                transform: `translateX(${d * 34}%) scale(${abs < 1 ? 1.2 - abs * 0.38 : 1 - abs * 0.18}) rotateY(${d * -18}deg)`,
                zIndex: 10 - Math.round(abs),
                opacity: Math.min(1, Math.max(0, 3 - abs)),
                pointerEvents: hidden ? 'none' : 'auto',
              }}
              onClick={() => {
                if (moved.current) return; // end of a drag, not a click
                if (Math.round(d) === 0) setLightbox(i);
                else setActive(i);
              }}
              aria-label={Math.round(d) === 0 ? `Open ${item.title}` : `Show ${item.title}`}
              tabIndex={hidden ? -1 : 0}
            >
              <Img uri={item.src} alt={item.title} sizes="(max-width: 980px) 70vw, 420px" className={styles.image} />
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

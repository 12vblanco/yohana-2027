import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import type { GalleryItem } from '../../content/types';
import { useMotionPaused } from '../../lib/motion';
import { Img } from './Img';
import { Lightbox } from './Lightbox';
import { Chevron } from './icons';
import styles from './Carousel3D.module.css';

/**
 * Cover-flow carousel (replaces Wix "3D Carousel"). Click the centre slide to open it with its caption.
 * Image galleries open in the lightbox; pass `renderSlide` + `onOpen` to show other slides (e.g. video posters).
 * Drag (mouse or touch) to scroll: slides follow the pointer and snap to the nearest one on release.
 * Auto-advances every few seconds (unless `autoplay` is false); pauses while hovered, focused, dragged or open in the lightbox.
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

interface BaseProps {
  label: string;
  /** autoplay direction: 1 = next slide comes in from the right (rotates left), -1 = rotates right */
  direction?: 1 | -1;
  /** verb for the centre slide's accessible name, e.g. "Open" or "Play video:" */
  openLabel?: string;
  /** how much the centre slide is enlarged (default 1.2; 1 = same scale as the stack around it) */
  centreScale?: number;
  /** title of the centre slide under the carousel (default true) */
  caption?: boolean;
  /** turn on its own every few seconds (default true) */
  autoplay?: boolean;
  className?: string;
}
interface ImageProps extends BaseProps {
  items: GalleryItem[];
  renderSlide?: never;
  onOpen?: never;
}
interface CustomProps extends BaseProps {
  items: { title: string }[];
  renderSlide: (index: number) => ReactNode;
  onOpen: (index: number) => void;
}

export function Carousel3D(props: ImageProps | CustomProps) {
  const { label, direction = 1, openLabel = 'Open', centreScale = 1.2, caption = true, autoplay = true, className = '', renderSlide, onOpen } = props;
  const items: { title: string }[] = props.items;
  // image galleries only: custom slides handle their own opening
  const gallery = onOpen ? null : (props.items as GalleryItem[]);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  // drag distance in slide steps (fractional), null when not dragging
  const [drag, setDrag] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  const motionPaused = useMotionPaused();
  const rotating = autoplay && n > 1 && !paused && !motionPaused && drag === null && lightbox === null;

  useEffect(() => {
    if (!rotating) return;
    return onTick(() => setActive((a) => (a + direction + n) % n));
  }, [rotating, n, direction]);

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
      className={`${styles.carousel} ${className}`}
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
              key={`${item.title}-${i}`}
              className={styles.slide}
              style={{
                transform: `translateX(${d * 34}%) scale(${abs < 1 ? centreScale - abs * (centreScale - 0.82) : 1 - abs * 0.18}) rotateY(${d * -18}deg)`,
                zIndex: 10 - Math.round(abs),
                opacity: Math.min(1, Math.max(0, 3 - abs)),
                pointerEvents: hidden ? 'none' : 'auto',
              }}
              onClick={() => {
                if (moved.current) return; // end of a drag, not a click
                if (Math.round(d) !== 0) setActive(i);
                else if (onOpen) onOpen(i);
                else setLightbox(i);
              }}
              aria-label={`${Math.round(d) === 0 ? openLabel : 'Show'} ${item.title} (${i + 1} of ${n})`}
              aria-current={Math.round(d) === 0 || undefined}
              tabIndex={hidden ? -1 : 0}
            >
              {renderSlide ? (
                renderSlide(i)
              ) : (
                <Img uri={gallery![i].src} alt="" sizes="(max-width: 980px) 70vw, 420px" className={styles.image} />
              )}
            </button>
          );
        })}
      </div>
      <button className={`${styles.arrow} ${styles.prev}`} onClick={() => setActive((active - 1 + n) % n)} aria-label={`Previous: ${label}`}>
        <Chevron dir="left" />
      </button>
      <button className={`${styles.arrow} ${styles.next}`} onClick={() => setActive((active + 1) % n)} aria-label={`Next: ${label}`}>
        <Chevron dir="right" />
      </button>
      {caption && (
        // announced only when the visitor turns the carousel, not on every automatic turn
        <p className={styles.caption} aria-live={rotating ? 'off' : 'polite'}>
          {items[active].title}
        </p>
      )}
      {gallery && (
        <Lightbox
          items={gallery.map((it) => ({ uri: it.src, alt: it.title, title: it.title, description: it.description }))}
          index={lightbox}
          onChange={(i) => {
            setLightbox(i);
            if (i !== null) setActive(i);
          }}
        />
      )}
    </div>
  );
}

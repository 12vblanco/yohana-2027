import { useEffect, useRef } from 'react';
import { videoSrc } from '../../content';
import styles from './BgVideo.module.css';

/** Muted looping background video with the halftone grid overlay. Loads + plays only while in view. */
export function BgVideo({ id, grid = true }: { id: string; grid?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const { src, poster } = videoSrc(id);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          void v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <div className={styles.wrap} aria-hidden="true">
      <video ref={ref} className={styles.video} poster={poster} muted loop playsInline preload="none" />
      {grid && <div className={styles.grid} />}
    </div>
  );
}

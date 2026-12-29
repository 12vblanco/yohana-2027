import { setMotionPaused, useMotionPaused } from '../../lib/motion';
import styles from './MotionToggle.module.css';

/** Pause / restart every moving element on the page (videos, carousels, slideshows, photo strip). */
export function MotionToggle({ className = '' }: { className?: string }) {
  const paused = useMotionPaused();
  return (
    <button type="button" className={`${styles.toggle} ${className}`} data-paused={paused || undefined} onClick={() => setMotionPaused(!paused)}>
      <span>{paused ? 'Restart motion' : 'Pause motion'}</span>
      <svg className={styles.icon} viewBox="0 0 12 12" aria-hidden="true">
        {paused ? <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" /> : <path d="M3 1.5v9M9 1.5v9" stroke="currentColor" strokeWidth="2.4" />}
      </svg>
    </button>
  );
}

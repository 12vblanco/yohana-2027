import styles from './Signature.module.css';

/*
 * "yf." monoline signature traced from /brand/signature.webp (its narrow loops collapsed to single strokes).
 * Strokes are drawn one after another at a steady writing speed (delay/duration in seconds), then the dot lands.
 * The animation runs each time the component mounts.
 */
const STROKES = [
  // y
  { d: 'M17,21.5 C15.6,26 14,30 14,32.3 C14,34.2 16.2,34.1 18.2,32.4 C21.2,29.8 24,25.2 26,21 C24.4,29 19,40 3,58.5', delay: 0.3, dur: 0.75 },
  // f stem, from the top hook down
  { d: 'M47.5,3 C47.5,0.6 45.2,0.8 43.8,3.6 C38,15 28,35 22.5,50.5', delay: 1.17, dur: 0.57 },
  // f crossbar
  { d: 'M22.5,38.5 C30,34.3 38,29.2 45.5,23.5', delay: 1.86, dur: 0.28 },
];
const DOT_DELAY = 2.24;

export function Signature({ className = '' }: { className?: string }) {
  return (
    <svg className={`${styles.signature} ${className}`} viewBox="0 0 52 60" aria-hidden="true">
      {STROKES.map(({ d, delay, dur }) => (
        <path key={d} className={styles.path} d={d} pathLength={1} style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }} />
      ))}
      <circle className={styles.dot} cx="50" cy="21.8" r="1.6" style={{ animationDelay: `${DOT_DELAY}s` }} />
    </svg>
  );
}

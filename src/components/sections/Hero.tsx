import { useState } from 'react';
import { site, videoSrc } from '../../content';
import { BgVideo } from '../ui/BgVideo';
import { VideoModal } from '../ui/VideoModal';
import { ExpandIcon } from '../ui/icons';
import styles from './Hero.module.css';

/*
 * "yf." monoline signature traced from /brand/signature.webp (its narrow loops collapsed to single strokes).
 * Strokes are drawn one after another at a steady writing speed (delay/duration in seconds), then the dot lands.
 */
const SIGNATURE_STROKES = [
  // y
  { d: 'M17,21.5 C15.6,26 14,30 14,32.3 C14,34.2 16.2,34.1 18.2,32.4 C21.2,29.8 24,25.2 26,21 C24.4,29 19,40 3,58.5', delay: 0.3, dur: 0.75 },
  // f stem, from the top hook down
  { d: 'M47.5,3 C47.5,0.6 45.2,0.8 43.8,3.6 C38,15 28,35 22.5,50.5', delay: 1.17, dur: 0.57 },
  // f crossbar
  { d: 'M22.5,38.5 C30,34.3 38,29.2 45.5,23.5', delay: 1.86, dur: 0.28 },
];
const SIGNATURE_DOT_DELAY = 2.24;

export function SiteHeader() {
  return (
    <header id="site-header" className={styles.header} data-nav-tone="dark">
      <div className="stage">
        <a href="#introduction" className={styles.brand}>
          <svg className={styles.signature} viewBox="0 0 52 60" aria-hidden="true">
            {SIGNATURE_STROKES.map(({ d, delay, dur }) => (
              <path key={d} className={styles.signaturePath} d={d} pathLength={1} style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` }} />
            ))}
            <circle className={styles.signatureDot} cx="50" cy="21.8" r="1.6" style={{ animationDelay: `${SIGNATURE_DOT_DELAY}s` }} />
          </svg>
          <span className={styles.name}>{site.meta.name}</span>
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  const { intro, headline, video } = site.hero;
  const [playing, setPlaying] = useState(false);
  const { src, poster } = videoSrc(video);
  return (
    <section id="introduction" className={styles.hero} aria-label="Introduction" data-nav-tone="dark">
      <BgVideo id={video} />
      <div className={`stage ${styles.inner}`}>
        <p className={styles.intro}>{intro}</p>
        <h1 className={styles.headline}>{headline}</h1>
      </div>
      <button className={styles.watch} onClick={() => setPlaying(true)} aria-label="Watch the video">
        <ExpandIcon className={styles.watchIcon} />
      </button>
      <VideoModal src={src} poster={poster} title="Introduction video" open={playing} onClose={() => setPlaying(false)} />
    </section>
  );
}

import { useState } from 'react';
import { site, videoSrc } from '../../content';
import { BgVideo } from '../ui/BgVideo';
import { VideoModal } from '../ui/VideoModal';
import { ExpandIcon } from '../ui/icons';
import styles from './Hero.module.css';

/* single pen stroke traced from /brand/signature.webp, so it can be drawn on load */
const SIGNATURE_PATH =
  'M17,21.5 C16,25 14.5,29 14,32 C13.8,33.5 15.5,34 17,33 C20,31 24,25 26,21 C25,27 22,34 18,41 C14,48 10,54 7,57.5 C5,60 1.5,59.5 2.5,57 C5,51 10,44 15,39 C20,34 25,30 30,26.5 C35,21 40,12 45,2 C46,0.5 48,1 47.5,3 C46,10 39,19 34,25.5 C30,31 27,38 24,46 C22.5,50 22,51.5 23.5,50.5 C25,48 26.5,41 28.5,35.5 C34,32 41,27 45.5,23.5';

export function SiteHeader() {
  return (
    <header id="site-header" className={styles.header} data-nav-tone="dark">
      <div className="stage">
        <a href="#introduction" className={styles.brand}>
          <svg className={styles.signature} viewBox="0 0 48 60" aria-hidden="true">
            <path className={styles.signaturePath} d={SIGNATURE_PATH} pathLength={1} />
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

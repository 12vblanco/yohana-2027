import { BgVideo } from './BgVideo';
import styles from './StripHeader.module.css';

/**
 * 401px band with the big yellow section title, over a background video or (without one) the section's own background.
 * `tone` says whether the band reads as light or dark, so the dot nav can pick a contrasting colour.
 */
export function StripHeader({ title, video, id, tone }: { title: string; video?: string; id: string; tone: 'light' | 'dark' }) {
  return (
    <header className={`${styles.strip} ${video ? styles.withVideo : ''}`} data-nav-tone={tone}>
      {video && <BgVideo id={video} />}
      <div className={`stage ${styles.inner}`}>
        <h2 id={id} className={styles.title} data-reveal>
          {title}
        </h2>
      </div>
    </header>
  );
}

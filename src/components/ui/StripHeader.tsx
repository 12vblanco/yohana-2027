import { BgVideo } from './BgVideo';
import styles from './StripHeader.module.css';

/**
 * 401px video band with the big yellow section title (Exhibition Design, Media Production).
 * `tone` says whether the video reads as light or dark, so the dot nav can pick a contrasting colour.
 */
export function StripHeader({ title, video, id, tone }: { title: string; video: string; id: string; tone: 'light' | 'dark' }) {
  return (
    <header className={styles.strip} data-nav-tone={tone}>
      <BgVideo id={video} />
      <div className={`stage ${styles.inner}`}>
        <h2 id={id} className={styles.title} data-reveal>
          {title}
        </h2>
      </div>
    </header>
  );
}

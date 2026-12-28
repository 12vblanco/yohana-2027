import { BgVideo } from './BgVideo';
import styles from './StripHeader.module.css';

/** 401px video band with the big yellow section title (Exhibition Design, Media Production). */
export function StripHeader({ title, video, id }: { title: string; video: string; id: string }) {
  return (
    <header className={styles.strip}>
      <BgVideo id={video} />
      <div className={`stage ${styles.inner}`}>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </div>
    </header>
  );
}

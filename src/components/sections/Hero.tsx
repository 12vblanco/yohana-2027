import { site } from '../../content';
import { BgVideo } from '../ui/BgVideo';
import styles from './Hero.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className="stage">
        <a href="#introduction" className={styles.brand}>
          <img src="/brand/signature.webp" alt="" width={23} height={30} />
          <span>{site.meta.name}</span>
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  const { intro, headline, video } = site.hero;
  return (
    <section id="introduction" className={styles.hero} aria-label="Introduction">
      <BgVideo id={video} />
      <div className={`stage ${styles.inner}`}>
        <p className={styles.intro}>{intro}</p>
        <h1 className={styles.headline}>{headline}</h1>
      </div>
    </section>
  );
}

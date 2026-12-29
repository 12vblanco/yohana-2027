import { site } from '../../content';
import { BgVideo } from '../ui/BgVideo';
import { MotionToggle } from '../ui/MotionToggle';
import { Signature } from '../ui/Signature';
import styles from './Hero.module.css';

export function SiteHeader() {
  return (
    <header id="site-header" className={styles.header} data-nav-tone="dark">
      <div className="stage">
        <a href="#introduction" className={styles.brand}>
          <Signature />
          <span className={styles.name}>{site.meta.name}</span>
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  const { intro, headline, video } = site.hero;
  return (
    <section id="introduction" className={styles.hero} aria-label="Introduction" data-nav-tone="dark">
      <BgVideo id={video} />
      <div className={`stage ${styles.inner}`}>
        <p className={styles.intro}>{intro}</p>
        <h1 className={styles.headline}>{headline}</h1>
      </div>
      <MotionToggle className={styles.motion} />
    </section>
  );
}

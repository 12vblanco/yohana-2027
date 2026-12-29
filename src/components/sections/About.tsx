import { site } from '../../content';
import { Button } from '../ui/Button';
import { Callout } from '../ui/Callout';
import { Img } from '../ui/Img';
import { DownloadIcon } from '../ui/icons';
import styles from './About.module.css';

export function About() {
  const { heading, callout, photo, paragraphs, links } = site.about;
  return (
    <section id="about-section" className={styles.about} data-nav-tone="light" aria-labelledby="about-heading">
      <div className={`stage ${styles.grid}`}>
        <Callout data={callout} className={styles.callout} />

        <div className={styles.side}>
          <Img uri={photo.src} alt={photo.alt} sizes="251px" className={styles.photo} eager />
          <div className={styles.buttons}>
            <Button href={links.itp.href}>{links.itp.label}</Button>
            <Button href={links.cv.href} icon={<DownloadIcon />} className={styles.cv}>
              {links.cv.label}
            </Button>
            <Button href={links.napier.href} className={styles.wide}>
              {links.napier.label}
            </Button>
            <Button href={links.portfolio.href} className={styles.wide}>
              {links.portfolio.label}
            </Button>
          </div>
        </div>

        <div className={styles.text}>
          <h2 id="about-heading" className={styles.heading} data-reveal>
            {heading}
          </h2>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className={styles.paragraph}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

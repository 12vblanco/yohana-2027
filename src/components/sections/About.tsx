import { site } from '../../content';
import { Button } from '../ui/Button';
import { Callout } from '../ui/Callout';
import { Img } from '../ui/Img';
import { useToday, yearsBetween } from '../../lib/today';
import styles from './About.module.css';

// Start of curatorial career; drives the {years} token in the about text.
const CAREER_START = new Date(2015, 9, 1);

export function About() {
  const { heading, callout, photo, paragraphs, links } = site.about;
  const years = yearsBetween(CAREER_START, new Date(useToday()));
  return (
    <section id="about-section" className={`glow-bg ${styles.about}`} data-nav-tone="light" aria-labelledby="about-heading">
      <div className={`stage ${styles.grid}`}>
        <Callout data={callout} className={styles.callout} />

        <div className={styles.side}>
          <Img uri={photo.src} alt={photo.alt} sizes="251px" className={styles.photo} eager />
          <div className={styles.buttons}>
            <Button href={links.itp.href}>{links.itp.label}</Button>
            <Button href={links.napier.href}>{links.napier.label}</Button>
            <Button href={links.portfolio.href}>{links.portfolio.label}</Button>
          </div>
        </div>

        <div className={styles.text}>
          <h2 id="about-heading" className={styles.heading} data-reveal>
            {heading}
          </h2>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className={styles.paragraph}>
              {p.replace('{years}', String(years))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from '../../content';
import { Button } from '../ui/Button';
import { Img } from '../ui/Img';
import { MailIcon } from '../ui/icons';
import { TornEdge } from '../ui/TornEdge';
import styles from './CaseStudy.module.css';

export function CaseStudy() {
  const { heading, subtitle, abstract, image, button } = site.caseStudy;
  return (
    <section className={styles.case} aria-labelledby="case-study">
      <TornEdge color="var(--c-charcoal)" position="top" />
      <div className={`stage ${styles.grid}`}>
        <h2 id="case-study" className={styles.heading}>
          {heading}
        </h2>
        <Img uri={image.src} alt={image.alt} sizes="(max-width: 760px) 90vw, 451px" className={styles.cover} />
        <div className={styles.text}>
          <h3 className={styles.subtitle}>{subtitle}</h3>
          <p className={styles.abstract}>{abstract}</p>
          <Button href={button.href} variant="yellow" icon={<MailIcon />} className={styles.button}>
            {button.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

import { site } from '../../content';
import { Button } from '../ui/Button';
import { Callout } from '../ui/Callout';
import { Carousel3D } from '../ui/Carousel3D';
import { Slideshow } from '../ui/Slideshow';
import { StripHeader } from '../ui/StripHeader';
import styles from './ExhibitionDesign.module.css';

export function ExhibitionDesign() {
  const { heading, floorPlans, callout, concepts, recent, portfolio } = site.exhibitionDesign;
  return (
    <section id="exhibition-design-section" className={`glow-bg ${styles.section}`} data-nav-tone="dark" aria-labelledby="exhibition-design">
      <StripHeader tone="dark" id="exhibition-design" title={heading} />

      <div className={styles.paper}>
        <div className="stage">
          <h3 className={styles.subheading} data-reveal>{floorPlans.heading}</h3>
          <Carousel3D items={floorPlans.items} label={floorPlans.heading} />

          <Callout data={callout} tail="right" className={styles.callout} />

          <h3 className={styles.subheading} data-reveal>{concepts.heading}</h3>
          <Carousel3D items={concepts.items} label={concepts.heading} direction={-1} />
        </div>
      </div>

      <div className={styles.recent}>
        <div className={`stage ${styles.recentInner}`}>
          <h3 className={styles.subheading} data-reveal>{recent.heading}</h3>
          <Slideshow items={recent.items} label={recent.heading} className={styles.slideshow} />
          <Button href={portfolio.href} variant="yellow" className={styles.portfolio}>
            {portfolio.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

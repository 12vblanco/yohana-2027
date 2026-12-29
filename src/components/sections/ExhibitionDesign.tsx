import { site } from '../../content';
import { Button } from '../ui/Button';
import { Callout } from '../ui/Callout';
import { Carousel3D } from '../ui/Carousel3D';
import { Slideshow } from '../ui/Slideshow';
import { StripHeader } from '../ui/StripHeader';
import styles from './ExhibitionDesign.module.css';

export function ExhibitionDesign() {
  const { heading, video, floorPlans, callout, concepts, recent, portfolio } = site.exhibitionDesign;
  return (
    <section id="exhibition-design-section" className={styles.section} data-nav-tone="light" aria-labelledby="exhibition-design">
      <StripHeader tone="light" id="exhibition-design" title={heading} video={video} />

      <div className={`paper ${styles.paper}`}>
        <div className={`stage ${styles.ruled}`}>
          <h3 className={styles.subheading} data-reveal>{floorPlans.heading}</h3>
          <Carousel3D items={floorPlans.items} label={floorPlans.heading} />

          <Callout data={callout} className={styles.callout} />

          <h3 className={styles.subheading} data-reveal>{concepts.heading}</h3>
          <Carousel3D items={concepts.items} label={concepts.heading} direction={-1} />
        </div>
      </div>

      <div className={styles.recent}>
        <div className={`stage ${styles.ruled} ${styles.recentInner}`}>
          <h3 className={styles.subheading} data-reveal>{recent.heading}</h3>
          <Slideshow items={recent.items} label={recent.heading} className={styles.slideshow} />
          <Button href={portfolio.href} className={styles.portfolio}>
            {portfolio.label}
          </Button>
        </div>
      </div>
    </section>
  );
}

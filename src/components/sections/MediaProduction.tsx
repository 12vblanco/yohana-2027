import { site } from '../../content';
import { Callout } from '../ui/Callout';
import { PhotoStrip } from '../ui/PhotoStrip';
import { Slideshow } from '../ui/Slideshow';
import { VideoPlaylist } from '../ui/VideoPlaylist';
import styles from './MediaProduction.module.css';

export function MediaProduction() {
  const { heading, callout, designLayout, videos, photography } = site.mediaProduction;
  return (
    <section id="media-production-section" className={`glow-bg ${styles.media}`} data-nav-tone="dark" aria-labelledby="media-production">
      <div className={`stage ${styles.inner}`}>
        {/* no visible heading: kept for screen readers and as the dot-nav anchor */}
        <h2 id="media-production" className={`visually-hidden ${styles.anchor}`}>
          {heading}
        </h2>
        <Callout data={callout} className={styles.callout} />

        <h3 className={styles.subheading} data-reveal>{designLayout.heading}</h3>
        <div className={styles.layouts}>
          {designLayout.galleries.map((g, i) => (
            <Slideshow key={i} items={g} label={`${designLayout.heading} ${i + 1}`} fit="contain" interval={6000 + i * 900} className={styles.layoutShow} />
          ))}
        </div>

        <h3 className={`${styles.subheading} ${styles.videoHeading}`} data-reveal>{videos.heading}</h3>
        <div className={styles.videos}>
          <VideoPlaylist items={videos.items} />
        </div>

        <h3 className={`${styles.subheading} ${styles.photoHeading}`} data-reveal>{photography.heading}</h3>
      </div>
      <div className={styles.photos}>
        <PhotoStrip items={photography.items} label={photography.heading} />
      </div>
    </section>
  );
}

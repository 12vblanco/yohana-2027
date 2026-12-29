import { resolveMedia, site } from '../../content';
import { Callout } from '../ui/Callout';
import { PhotoStrip } from '../ui/PhotoStrip';
import { Slideshow } from '../ui/Slideshow';
import { StripHeader } from '../ui/StripHeader';
import { VideoPlaylist } from '../ui/VideoPlaylist';
import styles from './MediaProduction.module.css';

const AURORA = 'ff0023_e09b107bff704d70b42e38f03543e744~mv2.jpg';

export function MediaProduction() {
  const { heading, video, callout, designLayout, videos, photography } = site.mediaProduction;
  const bg = resolveMedia(AURORA);
  return (
    <section id="media-production-section" className={styles.media} data-nav-tone="dark" aria-labelledby="media-production">
      <div className={styles.bg} style={bg ? { backgroundImage: `url(${bg.url(1280)})` } : undefined} aria-hidden="true" />
      <StripHeader tone="light" id="media-production" title={heading} video={video} />

      <div className={`stage ${styles.inner}`}>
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
        <PhotoStrip items={photography.items} />
      </div>
    </section>
  );
}

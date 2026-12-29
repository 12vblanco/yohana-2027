import type { CSSProperties } from 'react';
import { resolveMedia, site } from '../../content';
import type { OutlineNode } from '../../content/types';
import { Callout } from '../ui/Callout';
import { Img } from '../ui/Img';
import styles from './Talks.module.css';

function Outline({ nodes }: { nodes: OutlineNode[] }) {
  return (
    <ul className={styles.outline}>
      {nodes.map((n) => (
        <li key={n.text} className={styles.outlineItem}>
          {n.text}
          {n.children && <Outline nodes={n.children} />}
        </li>
      ))}
    </ul>
  );
}

// each card takes its slide's own ratio so the whole image shows, uncropped
const cardRatio = (uri: string) => {
  const m = resolveMedia(uri);
  return (m ? { '--ratio': `${m.width} / ${m.height}` } : {}) as CSSProperties;
};

export function Talks() {
  const { heading, callout, items } = site.talks;
  return (
    <section id="talks-workshops-section" className={`glow-bg ${styles.talks}`} data-nav-tone="dark" aria-labelledby="talks-workshops">
      <div className={`stage ${styles.inner}`}>
        <Callout data={callout} tail="right" className={styles.callout} />
        <h2 id="talks-workshops" className={styles.heading} data-reveal>
          {heading}
        </h2>
        <ul className={styles.grid}>
          {items.map((t) => (
            <li key={t.image} className={styles.card} tabIndex={0} style={cardRatio(t.image)}>
              <Img uri={t.image} alt="" sizes="(max-width: 760px) 100vw, 429px" className={styles.image} />
              <div className={styles.details}>
                <h3 className={`visually-hidden ${styles.title}`}>{t.title}</h3>
                <p className={styles.host}>
                  <strong className={styles.hostLabel}>{t.hostLabel}:</strong> {t.host}
                </p>
                <p className={styles.outlineLabel}>Outline:</p>
                <Outline nodes={t.outline} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

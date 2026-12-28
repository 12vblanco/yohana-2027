import { site } from '../../content';
import type { OutlineNode } from '../../content/types';
import { Callout } from '../ui/Callout';
import { Img } from '../ui/Img';
import styles from './Talks.module.css';

function Outline({ nodes }: { nodes: OutlineNode[] }) {
  return (
    <ul>
      {nodes.map((n) => (
        <li key={n.text}>
          {n.text}
          {n.children && <Outline nodes={n.children} />}
        </li>
      ))}
    </ul>
  );
}

export function Talks() {
  const { heading, callout, items } = site.talks;
  return (
    <section className={styles.talks} aria-labelledby="talks-workshops">
      <div className={`stage ${styles.inner}`}>
        <Callout data={callout} className={styles.callout} />
        <h2 id="talks-workshops" className={styles.heading}>
          {heading}
        </h2>
        <ul className={styles.grid}>
          {items.map((t) => (
            <li key={t.image} className={styles.card} tabIndex={0}>
              <Img uri={t.image} alt={t.title} sizes="(max-width: 760px) 100vw, 429px" />
              <div className={styles.details}>
                <h3 className="visually-hidden">{t.title}</h3>
                <p className={styles.host}>
                  <strong>{t.hostLabel}:</strong> {t.host}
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

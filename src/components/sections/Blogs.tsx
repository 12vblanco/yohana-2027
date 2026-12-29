import { site } from '../../content';
import { Img } from '../ui/Img';
import styles from './Blogs.module.css';

export function Blogs() {
  const { heading, items } = site.blogs;
  return (
    <section id="blogs-articles-section" className={`glow-bg ${styles.blogs}`} data-nav-tone="dark" aria-labelledby="blogs-articles">
      <div className={`stage ${styles.inner}`}>
        <h2 id="blogs-articles" className={styles.heading} data-reveal>
          {heading}
        </h2>
        <ul className={styles.grid}>
          {items.map((a) => {
            const body = (
              <>
                <div className={styles.media}>
                  <Img uri={a.src} alt="" sizes="(max-width: 760px) 100vw, 454px" className={styles.image} />
                </div>
                <h3 className={styles.title}>
                  {a.title}
                  {a.href && <span className="visually-hidden"> (opens in a new tab)</span>}
                </h3>
                <p className={styles.desc}>{a.description}</p>
              </>
            );
            return (
              <li key={a.title} className={styles.item}>
                {a.href ? (
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className={styles.card}>
                    {body}
                  </a>
                ) : (
                  <div className={styles.card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

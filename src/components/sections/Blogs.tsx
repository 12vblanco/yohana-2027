import { site } from '../../content';
import { Img } from '../ui/Img';
import styles from './Blogs.module.css';

export function Blogs() {
  const { heading, items } = site.blogs;
  return (
    <section className={styles.blogs} aria-labelledby="blogs-articles">
      <div className={`stage ${styles.inner}`}>
        <h2 id="blogs-articles" className={styles.heading}>
          {heading}
        </h2>
        <ul className={styles.grid}>
          {items.map((a) => {
            const body = (
              <>
                <div className={styles.media}>
                  <Img uri={a.src} alt="" sizes="(max-width: 760px) 100vw, 454px" />
                </div>
                <h3 className={styles.title}>{a.title}</h3>
                <p className={styles.desc}>{a.description}</p>
              </>
            );
            return (
              <li key={a.title}>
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

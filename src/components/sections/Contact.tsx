import { resolveMedia, site } from '../../content';
import { InstagramIcon, MailIcon } from '../ui/icons';
import styles from './Contact.module.css';

export function Contact() {
  const { heading, background } = site.contact;
  const { email, instagram } = site.meta;
  const bg = resolveMedia(background);
  return (
    <footer id="contact" className={styles.contact} data-nav-tone="light" aria-labelledby="contact-heading">
      {bg && <div className={styles.bg} style={{ backgroundImage: `url(${bg.url(1920)})` }} aria-hidden="true" />}
      <div className={`stage ${styles.inner}`}>
        <h2 id="contact-heading" className={styles.heading} data-reveal>
          {heading}
        </h2>
        <ul className={styles.icons}>
          <li className={styles.iconItem}>
            <a className={styles.iconLink} href={`mailto:${email}`} aria-label={`Email ${site.meta.name}`}>
              <MailIcon className={styles.iconSvg} />
            </a>
          </li>
          <li className={styles.iconItem}>
            <a className={styles.iconLink} href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon className={styles.iconSvg} />
            </a>
          </li>
        </ul>
        <p className={styles.legal}>
          {site.footer.copyright}
          <br className={styles.break} />
          {site.footer.notice}
        </p>
      </div>
    </footer>
  );
}

import { resolveMedia, site } from '../../content';
import { InstagramIcon, MailIcon } from '../ui/icons';
import { TornEdge } from '../ui/TornEdge';
import styles from './Contact.module.css';

export function Contact() {
  const { heading, background } = site.contact;
  const { email, instagram } = site.meta;
  const bg = resolveMedia(background);
  return (
    <footer id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <TornEdge color="#e8e6e6" position="top" />
      {bg && <div className={styles.bg} style={{ backgroundImage: `url(${bg.url(1920)})` }} aria-hidden="true" />}
      <div className={`stage ${styles.inner}`}>
        <h2 id="contact-heading" className={styles.heading}>
          {heading}
        </h2>
        <ul className={styles.icons}>
          <li>
            <a href={`mailto:${email}`} aria-label={`Email ${site.meta.name}`}>
              <MailIcon />
            </a>
          </li>
          <li>
            <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
          </li>
        </ul>
        <p className={styles.legal}>
          {site.footer.copyright}
          <br />
          {site.footer.notice}
        </p>
      </div>
    </footer>
  );
}

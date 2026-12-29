import { resolveMedia, site } from '../../content';
import { mailtoProps } from '../../lib/email';
import { useToday } from '../../lib/today';
import { InstagramIcon, MailIcon } from '../ui/icons';
import styles from './Contact.module.css';

export function Contact() {
  const { heading, background } = site.contact;
  const { instagram } = site.meta;
  // a profile without a URL yet still shows its icon, just not as a link
  const socials = [
    { label: 'Instagram', href: instagram, Icon: InstagramIcon },
  ];
  const bg = resolveMedia(background);
  const year = new Date(useToday()).getFullYear();
  return (
    <footer id="contact" className={styles.contact} data-nav-tone="light" aria-labelledby="contact-heading">
      {bg && <div className={styles.bg} style={{ backgroundImage: `url(${bg.url(1920)})` }} aria-hidden="true" />}
      <div className={`stage ${styles.inner}`}>
        <h2 id="contact-heading" className={styles.heading} data-reveal>
          {heading}
        </h2>
        <ul className={styles.icons}>
          <li className={styles.iconItem}>
            <a className={styles.iconLink} {...mailtoProps()} aria-label={`Email ${site.meta.name}`}>
              <MailIcon className={styles.iconSvg} />
            </a>
          </li>
          {socials.map(({ label, href, Icon }) => (
            <li key={label} className={styles.iconItem}>
              {href ? (
                <a className={styles.iconLink} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
                  <Icon className={styles.iconSvg} />
                </a>
              ) : (
                <span className={`${styles.iconLink} ${styles.iconSoon}`} role="img" aria-label={`${label} (coming soon)`} title={`${label}: coming soon`}>
                  <Icon className={styles.iconSvg} />
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className={styles.legal}>
          {site.footer.copyright.replace('{year}', String(year))}
          <br className={styles.break} />
          {site.footer.notice}
        </p>
      </div>
    </footer>
  );
}

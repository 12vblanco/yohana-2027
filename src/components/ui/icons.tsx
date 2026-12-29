import styles from './icons.module.css';

interface IconProps {
  className?: string;
}

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const DownloadIcon = ({ className = '' }: IconProps) => (
  <svg className={`${styles.icon} ${styles.download} ${className}`} viewBox="0 0 24 24" {...base} aria-hidden="true">
    <path className={styles.shape} d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4 17v3h16v-3" />
  </svg>
);

export const MailIcon = ({ className = '' }: IconProps) => (
  <svg className={`${styles.icon} ${styles.mail} ${className}`} viewBox="0 0 24 24" {...base} aria-hidden="true">
    <rect className={styles.shape} x="3" y="5" width="18" height="14" rx="1" />
    <path className={styles.shape} d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);

export const InstagramIcon = ({ className = '' }: IconProps) => (
  <svg className={`${styles.icon} ${styles.instagram} ${className}`} viewBox="0 0 24 24" {...base} strokeWidth={2} aria-hidden="true">
    <rect className={styles.shape} x="3" y="3" width="18" height="18" rx="5" />
    <circle className={styles.shape} cx="12" cy="12" r="4.2" />
    <circle className={styles.shape} cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const ArrowRight = ({ className = '' }: IconProps) => (
  <svg className={`${styles.icon} ${styles.arrowRight} ${className}`} viewBox="0 0 34 12" {...base} strokeWidth={1.2} aria-hidden="true">
    <path className={styles.shape} d="M0 6h32m-5-5 5 5-5 5" />
  </svg>
);

export const Chevron = ({ dir, className = '' }: IconProps & { dir: 'left' | 'right' }) => (
  <svg className={`${styles.icon} ${styles.chevron} ${dir === 'left' ? styles.chevronLeft : styles.chevronRight} ${className}`} viewBox="0 0 24 24" {...base} strokeWidth={2.75} aria-hidden="true">
    <path className={styles.shape} d={dir === 'left' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
  </svg>
);

export const LinkedInIcon = ({ className = '' }: IconProps) => (
  <svg className={`${styles.icon} ${styles.linkedin} ${className}`} viewBox="0 0 24 24" {...base} strokeWidth={2} aria-hidden="true">
    <rect className={styles.shape} x="3" y="3" width="18" height="18" rx="5" />
    <path className={styles.shape} d="M8 10.5V16.5M12 16.5v-3.5a2.25 2.25 0 0 1 4.5 0v3.5M12 10.5v6" />
    <circle className={styles.shape} cx="8" cy="7.6" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const PlayIcon = ({ className = '' }: IconProps) => (
  <svg className={`${styles.icon} ${styles.play} ${className}`} viewBox="0 0 68 68" aria-hidden="true">
    <circle className={styles.shape} cx="34" cy="34" r="33" fill="rgba(0,0,0,.55)" stroke="#fff" strokeWidth="2" />
    <path className={styles.shape} d="M27 21v26l20-13z" fill="#fff" />
  </svg>
);

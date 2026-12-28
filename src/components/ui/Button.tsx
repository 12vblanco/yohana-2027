import type { ReactNode } from 'react';
import styles from './Button.module.css';

interface Props {
  href: string;
  children: ReactNode;
  variant?: 'dark' | 'yellow';
  icon?: ReactNode;
  className?: string;
  download?: boolean;
}

export function Button({ href, children, variant = 'dark', icon, className = '', download }: Props) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`${styles.btn} ${styles[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
    >
      {children}
      {icon && <span className={styles.icon}>{icon}</span>}
    </a>
  );
}

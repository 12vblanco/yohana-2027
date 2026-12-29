import type { AnchorHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> {
  href: string;
  children: ReactNode;
  variant?: 'dark' | 'yellow';
  icon?: ReactNode;
  className?: string;
  download?: boolean;
}

export function Button({ href, children, variant = 'dark', icon, className = '', download, ...rest }: Props) {
  const external = /^https?:/.test(href);
  return (
    <a
      {...rest}
      href={href}
      className={`${styles.btn} ${styles[variant]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
    >
      {children}
      {icon && <span className={styles.icon}>{icon}</span>}
      {download && <span className="visually-hidden"> (download)</span>}
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}

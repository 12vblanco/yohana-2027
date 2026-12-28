const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" {...base} aria-hidden="true">
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4 17v3h16v-3" />
  </svg>
);

export const MailIcon = () => (
  <svg viewBox="0 0 24 24" {...base} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);

export const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={2} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const ArrowRight = () => (
  <svg viewBox="0 0 34 12" {...base} strokeWidth={1.2} aria-hidden="true">
    <path d="M0 6h32m-5-5 5 5-5 5" />
  </svg>
);

export const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg viewBox="0 0 24 24" {...base} strokeWidth={2} aria-hidden="true">
    <path d={dir === 'left' ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
  </svg>
);

export const PlayIcon = () => (
  <svg viewBox="0 0 68 68" aria-hidden="true">
    <circle cx="34" cy="34" r="33" fill="rgba(0,0,0,.55)" stroke="#fff" strokeWidth="2" />
    <path d="M27 21v26l20-13z" fill="#fff" />
  </svg>
);

import styles from './TornEdge.module.css';

// Hand-made rough paper edge (original artwork, not the Wix divider shape).
const PATH =
  'M0 18 L40 14 L62 19 L95 12 L130 17 L171 11 L208 16 L240 13 L262 20 L300 15 L338 18 L372 10 L410 16 L446 13 L480 19 L520 12 L555 17 L590 14 L628 20 L660 13 L700 17 L742 11 L780 16 L812 13 L850 19 L888 12 L925 18 L960 14 L998 17 L1036 10 L1072 16 L1110 13 L1146 19 L1180 12 L1220 17 L1256 14 L1290 20 L1330 12 L1366 16 L1400 13 L1440 17 L1440 40 L0 40 Z';

/** Torn-paper divider. `color` is the colour of the section it belongs to. */
export function TornEdge({ color, position }: { color: string; position: 'top' | 'bottom' }) {
  return (
    <svg
      className={`${styles.edge} ${styles[position]}`}
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ color }}
    >
      <path d={PATH} fill="currentColor" />
    </svg>
  );
}

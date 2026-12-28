import styles from './TornEdge.module.css';

// Hand-made rough paper edge (original artwork, not the Wix divider shape).
const PATH =
  'M0 18 L40 14 L62 19 L95 12 L130 17 L171 11 L208 16 L240 13 L262 20 L300 15 L338 18 L372 10 L410 16 L446 13 L480 19 L520 12 L555 17 L590 14 L628 20 L660 13 L700 17 L742 11 L780 16 L812 13 L850 19 L888 12 L925 18 L960 14 L998 17 L1036 10 L1072 16 L1110 13 L1146 19 L1180 12 L1220 17 L1256 14 L1290 20 L1330 12 L1366 16 L1400 13 L1440 17 L1440 40 L0 40 Z';

// Ripped edge, drawn like real torn card: a ragged tear line (mean-reverting random walk over a slow wave),
// a pale fibre rim of uneven width with loose fibres poking out, and a faint translucent outer fringe.
// Fixed seeds, so the shape is identical on every render.
const RIP_W = 1440;
const RIP_H = 56;
function makeRip(seed: number) {
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const phase = rand() * 10;
  const tear: [number, number][] = [];
  let walk = 0;
  for (let x = 0; x <= RIP_W; x += 2 + rand() * 3) {
    walk += (rand() - 0.5) * 3.2 - walk * 0.12;
    const y = 20 + 7 * Math.sin(x / 230 + phase) + 3 * Math.sin(x / 71 + phase * 2) + walk;
    tear.push([Math.min(x, RIP_W), y]);
  }
  tear.push([RIP_W, tear[tear.length - 1][1]]);

  // rim width wanders too, so the white edge is thick in places and almost gone in others
  let rim = 3;
  const fibre: [number, number][] = [];
  const fringe: [number, number][] = [];
  for (const [x, y] of tear) {
    rim = Math.max(0.6, Math.min(6, rim + (rand() - 0.5) * 1.6));
    if (rand() < 0.05) {
      // a loose fibre: a short, thin, leaning spike
      const len = 1.5 + rand() * 3.5;
      fibre.push([x - 0.4, y + rim], [x + (rand() - 0.5) * 3, y + rim + len], [x + 0.4, y + rim]);
    } else fibre.push([x, y + rim]);
    fringe.push([x, y + rim + 1 + rand() * 2.5]);
  }
  const f = (n: number) => n.toFixed(1);
  const close = (pts: [number, number][]) => `M0 0 H${RIP_W} ${[...pts].reverse().map(([x, y]) => `L${f(x)} ${f(y)}`).join(' ')} Z`;
  return { sheet: close(tear), fibre: close(fibre), fringe: close(fringe) };
}
const RIPS = { top: makeRip(11), bottom: makeRip(7) };

interface Props {
  /** colour of the section the edge belongs to */
  color: string;
  position: 'top' | 'bottom';
  /** zigzag = cut paper, ripped = torn sheet with fibre rim and shadow */
  variant?: 'zigzag' | 'ripped';
}

/** Torn-paper divider. */
export function TornEdge({ color, position, variant = 'zigzag' }: Props) {
  if (variant === 'ripped') {
    return (
      <svg className={`${styles.ripped} ${styles[position]}`} viewBox={`0 0 ${RIP_W} ${RIP_H}`} preserveAspectRatio="none" aria-hidden="true" style={{ color }}>
        <path className={styles.fringe} d={RIPS[position].fringe} />
        <path className={styles.fibre} d={RIPS[position].fibre} />
        <path className={styles.sheet} d={RIPS[position].sheet} fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      className={`${styles.edge} ${styles[position]}`}
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ color }}
    >
      <path className={styles.shape} d={PATH} fill="currentColor" />
    </svg>
  );
}

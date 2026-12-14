export type CodeLinePill = { width: number; color: string; opacity: number };

export type CodeLineRow = {
  pills: CodeLinePill[];
  /** Seconds one full loop takes. */
  duration: number;
  reverse: boolean;
};

const NEUTRAL = "#292C34";
const ACCENTS = ["#E3646E", "#BB72E9", "#3996DB", "#82BC4F", "#EABD5F"];

/** Horizontal space after each pill; keep in sync with `.code-lines__pill` in globals.css. */
export const PILL_GAP = 16;
/**
 * The loop shifts by exactly one pill set, so a set narrower than the screen
 * would leave an empty edge. 3840px covers a 4K-wide viewport.
 */
export const MIN_SET_WIDTH = 3840;
const MIN_DURATION = 40;
const MAX_DURATION = 110;

/** Small seeded PRNG so server and client render the same rows. */
const mulberry32 = (seed: number) => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const round = (value: number, decimals = 2) => Number(value.toFixed(decimals));

export const buildCodeLineRows = (seed: number, count: number): CodeLineRow[] => {
  const random = mulberry32(seed);
  const between = (min: number, max: number) => min + random() * (max - min);

  const rows = Array.from({ length: count }, (): CodeLineRow => {
    const pills: CodeLinePill[] = [];
    let setWidth = 0;
    while (setWidth < MIN_SET_WIDTH) {
      const neutral = random() < 0.5;
      const pill: CodeLinePill = {
        width: Math.round(between(40, 220)),
        color: neutral ? NEUTRAL : ACCENTS[Math.floor(random() * ACCENTS.length)],
        opacity: round(neutral ? between(0.6, 1) : between(0.2, 0.5)),
      };
      pills.push(pill);
      setWidth += pill.width + PILL_GAP;
    }
    return {
      pills,
      duration: Math.round(between(MIN_DURATION, MAX_DURATION)),
      reverse: random() < 0.5,
    };
  });

  // Guarantee movement in both directions whatever the seed.
  if (rows.length > 1 && rows.every((row) => row.reverse === rows[0].reverse)) {
    rows[1].reverse = !rows[0].reverse;
  }
  return rows;
};

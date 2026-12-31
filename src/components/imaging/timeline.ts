/** Everything that moves, as a function of how far along the animation is (0 to 1). */

type Key = readonly [at: number, value: number];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Eases between the values either side of `progress`, and holds the ends. */
export function track(progress: number, ...keys: readonly Key[]) {
  const next = keys.findIndex(([at]) => at > progress);
  if (next === 0) return keys[0][1];
  if (next === -1) return keys[keys.length - 1][1];
  const [from, a] = keys[next - 1];
  const [to, b] = keys[next];
  const t = (progress - from) / (to - from);
  return a + (b - a) * t * t * (3 - 2 * t);
}

/** Even progress from `from` to `to`, for things that fill up. */
const span = (progress: number, from: number, to: number) => clamp((progress - from) / (to - from));

/** The part of the animation each of the four steps plays. */
const STEPS = [
  { start: 0, end: 0.195 },
  { start: 0.2, end: 0.355 },
  { start: 0.36, end: 0.695 },
  { start: 0.7, end: 1 },
] as const;

/** How far through a step the animation is. */
export const stepProgress = (at: number, step: number) => span(at, STEPS[step].start, STEPS[step].end);

export const stepEnd = (step: number) => STEPS[step].end;

export type Playhead = { at: number; /** Whether it has reached the start of the chosen step. */ arrived: boolean };

/** Hurries to the start of the chosen step, forwards or back, then plays it at normal speed. */
export function advance({ at, arrived }: Playhead, step: number, seconds: number): Playhead {
  const { start, end } = STEPS[step];
  if (arrived) return { at: Math.min(end, at + seconds * 0.1), arrived };
  const hop = seconds * 0.6;
  if (Math.abs(start - at) <= hop) return { at: start, arrived: true };
  return { at: at + Math.sign(start - at) * hop, arrived };
}

export type ScreenState = { view: "off" | "network" | "install" | "update" | "ready"; done: number };

function screenAt(p: number): ScreenState {
  if (p < 0.2) return { view: "off", done: 0 };
  if (p < 0.4) return { view: "network", done: span(p, 0.22, 0.34) };
  if (p < 0.8) return { view: "install", done: span(p, 0.635, 0.69) };
  if (p < 0.92) return { view: "update", done: span(p, 0.82, 0.9) };
  return { view: "ready", done: 1 };
}

const OPEN = 1.87;

export function poseAt(p: number) {
  return {
    /** Turn of the whole laptop, in radians. */
    turn: track(p, [0, -0.62], [0.18, 0.42], [0.3, 0.16], [0.36, 0.16], [0.5, 0.62], [0.74, 0.5], [0.88, -0.38], [1, -0.3]),
    /** Lid: 0 is shut, π lies flat with the screen up. */
    lid: track(p, [0.05, 0], [0.19, OPEN], [0.37, OPEN], [0.48, Math.PI], [0.74, Math.PI], [0.84, OPEN]),
    /** Lid brought forward over the keyboard, once it is off its hinges. */
    lidForward: track(p, [0.39, 0], [0.49, 1], [0.73, 1], [0.82, 0]),
    displayLift: track(p, [0.36, 0], [0.48, 3], [0.75, 3], [0.84, 0]),
    deckLift: track(p, [0.38, 0], [0.49, 2.05], [0.74, 2.05], [0.82, 0]),
    boardLift: track(p, [0.4, 0], [0.5, 0.9], [0.73, 0.9], [0.8, 0]),
    diskOut: track(p, [0.48, 0], [0.55, 1], [0.7, 1], [0.75, 0]),
    /** The data on the disk: up when it leaves the laptop, flat when it goes back in. */
    blocks: track(p, [0.5, 0], [0.55, 1], [0.69, 1], [0.72, 0]),
    wiped: span(p, 0.575, 0.625),
    written: span(p, 0.635, 0.69),
    fan: p * 40,
    screen: screenAt(p),
    camera: {
      height: track(p, [0, 0.42], [0.18, 0.36], [0.31, 0.24], [0.36, 0.26], [0.5, 0.5], [0.59, 0.56], [0.74, 0.5], [0.87, 0.3], [1, 0.26]),
      distance: track(p, [0, 8.4], [0.18, 8.5], [0.31, 6.1], [0.36, 6.5], [0.42, 10.4], [0.5, 11.2], [0.59, 4.7], [0.69, 4.7], [0.78, 11], [0.88, 7.9], [1, 7.6]),
      x: track(p, [0.5, 0], [0.59, 1.92], [0.69, 1.92], [0.78, 0]),
      y: track(p, [0, 0.1], [0.18, 0.75], [0.31, 1.02], [0.36, 1], [0.42, 1.55], [0.5, 1.55], [0.59, 1.02], [0.69, 1.02], [0.78, 1.5], [0.88, 0.86], [1, 0.86]),
    },
  };
}

export type Pose = ReturnType<typeof poseAt>;

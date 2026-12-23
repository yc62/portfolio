/** Render scales, sharpest first. The surface is soft, so lower scales stay presentable. */
const SCALES = [1.5, 1, 0.7] as const;
const SAMPLE_FRAMES = 90;
const SLOW_FRAME_MS = 20;
/** High enough that a display capped at 30fps keeps its shader. */
const UNUSABLE_FRAME_MS = 45;
/** Longer gaps are the browser throttling or pausing the page, not slow rendering. */
const IGNORED_GAP_MS = 120;

export type QualityVerdict = "keep" | "lower" | "abandon";

export function scalesFor(devicePixelRatio: number): number[] {
  const top = Math.min(devicePixelRatio, SCALES[0]);
  return [top, ...SCALES.filter((scale) => scale < top)];
}

export function judge(averageFrameMs: number, atLowestScale: boolean): QualityVerdict {
  if (averageFrameMs <= SLOW_FRAME_MS) return "keep";
  if (!atLowestScale) return "lower";
  return averageFrameMs > UNUSABLE_FRAME_MS ? "abandon" : "keep";
}

/** Returns the average each time a full sample has been collected, otherwise null. */
export function createFrameSampler(): (frameMs: number) => number | null {
  let total = 0;
  let count = 0;
  return (frameMs) => {
    if (frameMs > IGNORED_GAP_MS) return null;
    total += frameMs;
    count += 1;
    if (count < SAMPLE_FRAMES) return null;
    const average = total / count;
    total = 0;
    count = 0;
    return average;
  };
}

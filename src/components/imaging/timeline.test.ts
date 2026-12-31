import { describe, expect, it } from "vitest";
import { poseAt, stepAt, track } from "./timeline";

describe("imaging timeline", () => {
  it("holds the ends and passes through every key", () => {
    const keys = [[0.2, 1], [0.4, 3], [0.6, 2]] as const;
    expect([0, 0.2, 0.4, 0.6, 1].map((p) => track(p, ...keys))).toEqual([1, 1, 3, 2, 2]);
  });

  it("goes through the four steps in order", () => {
    expect([0, 0.3, 0.6, 1].map(stepAt)).toEqual([0, 1, 2, 3]);
  });

  it("never jumps, so scrolling either way stays smooth", () => {
    const numbers = (p: number) => {
      const pose = poseAt(p);
      return [...Object.values(pose), ...Object.values(pose.camera)].filter((value) => typeof value === "number");
    };
    for (let p = 0; p < 1; p += 0.001) {
      const before = numbers(p);
      numbers(p + 0.001).forEach((value, i) => expect(Math.abs(value - before[i])).toBeLessThan(0.12));
    }
  });

  it("wipes the disk before writing to it, and puts everything back", () => {
    expect(poseAt(0.63).wiped).toBe(1);
    expect(poseAt(0.63).written).toBe(0);
    const { displayLift, deckLift, boardLift, diskOut, lidForward } = poseAt(1);
    expect([displayLift, deckLift, boardLift, diskOut, lidForward]).toEqual([0, 0, 0, 0, 0]);
  });
});

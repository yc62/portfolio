import { describe, expect, it } from "vitest";
import { createFrameSampler, judge, scalesFor } from "./quality";

describe("scalesFor", () => {
  it("caps dense screens at 1.5", () => {
    expect(scalesFor(3)).toEqual([1.5, 1, 0.7]);
  });
  it("never renders above the screen's own density", () => {
    expect(scalesFor(1)).toEqual([1, 0.7]);
    expect(scalesFor(1.25)).toEqual([1.25, 1, 0.7]);
  });
});

describe("judge", () => {
  it("keeps the scale at 60fps", () => {
    expect(judge(16.7, false)).toBe("keep");
  });
  it("lowers the scale when frames run long", () => {
    expect(judge(33, false)).toBe("lower");
  });
  it("gives up only when the lowest scale is unusable", () => {
    expect(judge(33, true)).toBe("keep");
    expect(judge(60, true)).toBe("abandon");
  });
});

describe("createFrameSampler", () => {
  it("reports one average per full sample and starts again", () => {
    const sample = createFrameSampler();
    const results = Array.from({ length: 180 }, () => sample(10));
    expect(results.filter((value) => value !== null)).toEqual([10, 10]);
  });
  it("ignores tab-switch gaps", () => {
    const sample = createFrameSampler();
    sample(5000);
    const results = Array.from({ length: 90 }, () => sample(16));
    expect(results.at(-1)).toBe(16);
  });
});

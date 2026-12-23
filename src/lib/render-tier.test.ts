import { describe, expect, it } from "vitest";
import { pickTier, type TierSignals } from "./render-tier";

const capable: TierSignals = {
  reducedMotion: false,
  finePointer: true,
  wideViewport: true,
  saveData: false,
  webgl2: true,
};

describe("pickTier", () => {
  it("runs the shader on a capable desktop", () => {
    expect(pickTier(capable)).toBe("full");
  });

  it.each([
    { finePointer: false },
    { wideViewport: false },
    { saveData: true },
    { webgl2: false },
  ])("uses the still image with %o", (override) => {
    expect(pickTier({ ...capable, ...override })).toBe("static");
  });

  it("puts reduced motion ahead of everything else", () => {
    expect(pickTier({ ...capable, reducedMotion: true })).toBe("reduced");
    expect(pickTier({ ...capable, reducedMotion: true, webgl2: false })).toBe("reduced");
  });
});

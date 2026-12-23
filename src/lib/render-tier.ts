export type RenderTier = "full" | "static" | "reduced";

export type TierSignals = {
  reducedMotion: boolean;
  finePointer: boolean;
  wideViewport: boolean;
  saveData: boolean;
  webgl2: boolean;
};

export function pickTier(signals: TierSignals): RenderTier {
  if (signals.reducedMotion) return "reduced";
  const canRunShader =
    signals.finePointer && signals.wideViewport && !signals.saveData && signals.webgl2;
  return canRunShader ? "full" : "static";
}

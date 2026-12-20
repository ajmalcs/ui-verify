import type { PageSnapshot } from "./capture.js";

export interface BaselineMetrics {
  horizontalOverflowPx: number;
  genericCopyHits: number;
}

export function compareMetrics(snapshot: PageSnapshot, baseline: BaselineMetrics) {
  return {
    overflowDeltaPx: snapshot.horizontalOverflowPx - baseline.horizontalOverflowPx,
    regression: snapshot.horizontalOverflowPx > baseline.horizontalOverflowPx,
  };
}

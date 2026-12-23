/** Percentage along the bubble edge, aligned to the target after viewport clamping. */
export function tooltipArrowOffset(targetCenter: number, bubbleStart: number, bubbleSize: number, inset: number): number {
  if (bubbleSize <= 0) return 50;
  const safeInset = Math.min(Math.max(0, inset), bubbleSize / 2);
  return Math.min(Math.max(targetCenter - bubbleStart, safeInset), bubbleSize - safeInset) / bubbleSize * 100;
}
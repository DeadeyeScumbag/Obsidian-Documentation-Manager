import { describe, expect, it } from "vitest";
import { getScrollbarMetrics } from "../src/views/components/layout/OverlayScrollbar";

describe("overlay scrollbar", () => {
  it("maps scroll positions to a proportional thumb and clamps overscroll", () => {
    expect(getScrollbarMetrics(1000, 400, 300)).toEqual({
      height: 160,
      top: 120,
      position: 300,
      maxScroll: 600,
    });
    expect(getScrollbarMetrics(1000, 400, 700).top).toBe(240);
    expect(getScrollbarMetrics(1000, 400, -10).top).toBe(0);
  });

  it("hides without overflow and keeps a draggable thumb for long content", () => {
    expect(getScrollbarMetrics(400, 400, 0).height).toBe(0);
    const metrics = getScrollbarMetrics(100000, 400, 99600);
    expect(metrics.height).toBe(24);
    expect(metrics.top).toBe(376);
  });

  it("keeps the thumb within a shorter track while preserving the full scroll range", () => {
    expect(getScrollbarMetrics(1000, 400, 0, 300)).toEqual({
      height: 120,
      top: 0,
      position: 0,
      maxScroll: 600,
    });
    expect(getScrollbarMetrics(1000, 400, 600, 300).top).toBe(180);
    expect(getScrollbarMetrics(100000, 400, 99600, 10)).toMatchObject({
      height: 10,
      top: 0,
    });
  });
});

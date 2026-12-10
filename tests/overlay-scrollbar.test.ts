// @vitest-environment jsdom
import { fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getScrollbarMetrics } from "../src/views/components/layout/OverlayScrollbar";
import { getEditorScrollbarTrack, mountOverlayScrollbar } from "../src/views/overlayScrollbar";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  document.documentElement.style.removeProperty("font-size");
  document.body.replaceChildren();
});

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

  it("insets editor tracks by one rem on each end and preserves the full scroll range", () => {
    document.documentElement.style.fontSize = "20px";
    vi.stubGlobal("innerHeight", 400);
    const track = getEditorScrollbarTrack();
    expect(track).toEqual({ top: 20, height: 360 });
    const top = getScrollbarMetrics(1000, 400, 0, track.height);
    const bottom = getScrollbarMetrics(1000, 400, 600, track.height);
    expect(top.top + track.top).toBe(20);
    expect(bottom.top + bottom.height + track.top).toBe(380);
    expect(bottom.position).toBe(600);
    vi.stubGlobal("innerHeight", 30);
    expect(getEditorScrollbarTrack().height).toBe(0);
  });

  it("updates the editor thumb as content changes and fades it after scrolling", () => {
    vi.useFakeTimers();
    let update = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal("ResizeObserver", class {
      constructor(callback: () => void) { update = callback; }
      observe() {}
      disconnect = disconnect;
    });
    const height = vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(2000);
    vi.stubGlobal("innerHeight", 400);
    vi.stubGlobal("scrollY", 800);
    const scrollbar = document.createElement("div");
    document.body.append(scrollbar);
    const dispose = mountOverlayScrollbar(scrollbar, getScrollbarMetrics,
      () => ({ top: 0, height: window.innerHeight }), [document.body]);
    try {
      expect(scrollbar.hidden).toBe(false);
      expect(scrollbar.firstElementChild?.getAttribute("style")).toContain("height: 80px");
      expect(scrollbar.getAttribute("aria-valuenow")).toBe("800");
      fireEvent.scroll(window);
      expect(scrollbar.classList.contains("visible")).toBe(true);
      vi.advanceTimersByTime(1000);
      expect(scrollbar.classList.contains("visible")).toBe(false);
      height.mockReturnValue(300);
      update();
      expect(scrollbar.hidden).toBe(true);
    } finally {
      dispose();
    }
    expect(disconnect).toHaveBeenCalledOnce();
    fireEvent.scroll(window);
    expect(scrollbar.classList.contains("visible")).toBe(false);
  });

  it("supports dragging and keyboard scrolling within a bounded dashboard track", () => {
    vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(1000);
    vi.stubGlobal("innerHeight", 400);
    vi.stubGlobal("scrollY", 0);
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const scrollBy = vi.spyOn(window, "scrollBy").mockImplementation(() => {});
    const scrollbar = document.createElement("div");
    scrollbar.setPointerCapture = vi.fn();
    document.body.append(scrollbar);
    const dispose = mountOverlayScrollbar(scrollbar, getScrollbarMetrics,
      () => ({ top: 20, height: 300 }), [document.body]);
    try {
      expect(scrollbar.style.top).toBe("20px");
      expect(scrollbar.style.height).toBe("300px");
      fireEvent.keyDown(scrollbar, { key: "PageDown" });
      expect(scrollBy).toHaveBeenCalledWith(0, 400);
      fireEvent.pointerDown(scrollbar.firstElementChild!, { button: 0, clientY: 20, pointerId: 1 });
      fireEvent.pointerMove(scrollbar, { clientY: 110, pointerId: 1 });
      expect(scrollTo).toHaveBeenLastCalledWith(0, 300);
      fireEvent.pointerUp(scrollbar);
      scrollTo.mockClear();
      fireEvent.pointerMove(scrollbar, { clientY: 200, pointerId: 1 });
      expect(scrollTo).not.toHaveBeenCalled();
    } finally {
      dispose();
    }
  });
});

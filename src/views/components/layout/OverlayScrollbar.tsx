import { useEffect, useRef } from "react";
import {
  getEditorScrollbarTrack,
  getScrollbarMetrics,
  mountOverlayScrollbar,
} from "../../overlayScrollbar";

export { getScrollbarMetrics } from "../../overlayScrollbar";

/**
 * Renders the shared overlay scrollbar for a dashboard or editor tab.
 * @returns The interactive scrollbar.
 * @param param1 The props object containing the fullPage flag.
 * @param param1.fullPage Whether the scrollbar should cover the full page.
 * @environment Needs review. Observed imports: `react`, `../../overlayScrollbar`. Observed runtime references: `document`, `window`.
 */
export function OverlayScrollbar({ fullPage = false }: { fullPage?: boolean }) {
  const scrollbar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scrollbar.current;
    if (!element) return;
    if (fullPage)
      return mountOverlayScrollbar(
        element,
        getScrollbarMetrics,
        getEditorScrollbarTrack,
        [document.body],
      );
    const shell = document.querySelector<HTMLElement>(".panel-shell");
    const tabs = document.querySelector<HTMLElement>(".panel-tabs");
    if (!shell || !tabs) throw new Error("Missing documentation panel layout.");
    return mountOverlayScrollbar(
      element,
      getScrollbarMetrics,
      () => {
        const top = parseFloat(getComputedStyle(shell).paddingTop);
        return {
          top,
          height: Math.max(
            0,
            Math.min(window.innerHeight, tabs.getBoundingClientRect().top) -
              top,
          ),
        };
      },
      [document.body, tabs],
    );
  }, [fullPage]);

  return (
    <div
      ref={scrollbar}
      className="overlay-scrollbar"
      role="scrollbar"
      aria-label={fullPage ? "Editor scrollbar" : "Dashboard scrollbar"}
      aria-controls="root"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={0}
      aria-valuenow={0}
      tabIndex={0}
      hidden
    />
  );
}

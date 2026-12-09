import { useEffect, useRef, useState } from "react";

/**
 * Calculates the overlay scrollbar thumb size and position.
 * @param scrollHeight The total scrollable content height.
 * @param viewportHeight The visible viewport height.
 * @param scrollTop The current scroll offset.
 * @param trackHeight The scrollbar track height.
 * @returns The thumb metrics and scroll bounds.
 */
export function getScrollbarMetrics(
  scrollHeight: number,
  viewportHeight: number,
  scrollTop: number,
  trackHeight = viewportHeight,
) {
  const maxScroll = Math.max(0, scrollHeight - viewportHeight);
  const height = maxScroll
    ? Math.min(
        trackHeight,
        Math.max(24, (trackHeight * viewportHeight) / scrollHeight),
      )
    : 0;
  const position = Math.min(maxScroll, Math.max(0, scrollTop));
  return {
    height,
    top: maxScroll ? (position / maxScroll) * (trackHeight - height) : 0,
    position,
    maxScroll,
  };
}

/**
 * Renders an interactive overlay scrollbar for the dashboard.
 * @returns The scrollbar, or null when scrolling is unavailable.
 */
export function OverlayScrollbar() {
  const [metrics, setMetrics] = useState({
    height: 0,
    top: 0,
    position: 0,
    maxScroll: 0,
  });
  const [track, setTrack] = useState({ top: 0, height: 0 });
  const [visible, setVisible] = useState(false);
  const dragOffset = useRef<number | undefined>(undefined);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const shell = document.querySelector<HTMLElement>(".panel-shell");
    const tabs = document.querySelector<HTMLElement>(".panel-tabs");
    if (!shell || !tabs) throw new Error("Missing documentation panel layout.");
    const update = () => {
      const top = parseFloat(getComputedStyle(shell).paddingTop);
      const height = Math.max(
        0,
        Math.min(window.innerHeight, tabs.getBoundingClientRect().top) - top,
      );
      setTrack({ top, height });
      setMetrics(
        getScrollbarMetrics(
          document.documentElement.scrollHeight,
          window.innerHeight,
          window.scrollY,
          height,
        ),
      );
    };
    const onScroll = () => {
      update();
      setVisible(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setVisible(false), 1000);
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    observer.observe(tabs);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      clearTimeout(hideTimer);
    };
  }, []);

  const scrollToPointer = (clientY: number) => {
    const travel = track.height - metrics.height;
    if (travel > 0) {
      window.scrollTo(
        0,
        ((clientY - track.top - (dragOffset.current ?? 0)) / travel) *
          metrics.maxScroll,
      );
    }
  };

  if (!metrics.maxScroll || !track.height) return null;
  return (
    <div
      className={`overlay-scrollbar${visible ? " visible" : ""}`}
      style={{ top: track.top, height: track.height }}
      role="scrollbar"
      aria-label="Dashboard scrollbar"
      aria-controls="root"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={metrics.maxScroll}
      aria-valuenow={Math.round(metrics.position)}
      tabIndex={0}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        const thumb = event.currentTarget.firstElementChild;
        dragOffset.current =
          event.target === thumb
            ? event.clientY - track.top - metrics.top
            : metrics.height / 2;
        event.currentTarget.setPointerCapture(event.pointerId);
        scrollToPointer(event.clientY);
        event.preventDefault();
      }}
      onPointerMove={(event) => {
        if (dragOffset.current !== undefined) scrollToPointer(event.clientY);
      }}
      onPointerUp={() => {
        dragOffset.current = undefined;
      }}
      onPointerCancel={() => {
        dragOffset.current = undefined;
      }}
      onLostPointerCapture={() => {
        dragOffset.current = undefined;
      }}
      onKeyDown={(event) => {
        const offsets: Record<string, number> = {
          ArrowUp: -40,
          ArrowDown: 40,
          PageUp: -window.innerHeight,
          PageDown: window.innerHeight,
          Home: -metrics.maxScroll,
          End: metrics.maxScroll,
        };
        const offset = offsets[event.key];
        if (offset === undefined) return;
        event.preventDefault();
        window.scrollBy(0, offset);
      }}
    >
      <div
        className="overlay-scrollbar-thumb"
        style={{ height: metrics.height, top: metrics.top }}
      />
    </div>
  );
}

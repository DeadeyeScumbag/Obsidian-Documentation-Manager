/**
 * Calculates the metrics for an overlay scrollbar based on the scrollable content and viewport dimensions.
 * @param scrollHeight The total height of the scrollable content.
 * @param viewportHeight The height of the viewport.
 * @param scrollTop The current scroll position from the top.
 * @param trackHeight The height of the scrollbar track.
 * @returns An object containing the scrollbar metrics: `height`, `top`, `position`, and `maxScroll`.
 * @environment Needs review. Observed runtime references: `document`, `window`.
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
 * Retrieves the track metrics for the editor scrollbar.
 * @returns An object containing the `top` offset and `height` of the scrollbar track.
 * @environment Needs review. Observed runtime references: `document`, `window`.
 */
export function getEditorScrollbarTrack() {
  const inset = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return { top: inset, height: Math.max(0, window.innerHeight - 2 * inset) };
}

// Keep this initializer self-contained so the inline remediation webview can use it too.
/**
 * Mounts an overlay scrollbar on the specified element and synchronizes it with the observed scrollable elements.
 * @param element The container element for the overlay scrollbar.
 * @param measure The function to calculate scrollbar metrics.
 * @param getTrack The function to retrieve the scrollbar track metrics.
 * @param observed An array of elements whose scroll positions should be observed.
 * @returns Nothing.
 * @environment Needs review. Observed runtime references: `document`, `window`.
 */
export function mountOverlayScrollbar(
  element: HTMLElement,
  measure: typeof getScrollbarMetrics,
  getTrack: () => { top: number; height: number },
  observed: HTMLElement[],
) {
  const thumb = document.createElement("div");
  thumb.className = "overlay-scrollbar-thumb";
  element.append(thumb);
  let track = { top: 0, height: 0 };
  let metrics = measure(0, 0, 0);
  let dragOffset: number | undefined;
  let hideTimer: ReturnType<typeof setTimeout> | undefined;
  const update = () => {
    track = getTrack();
    metrics = measure(
      document.documentElement.scrollHeight,
      window.innerHeight,
      window.scrollY,
      track.height,
    );
    element.hidden = !metrics.maxScroll || !track.height;
    element.style.top = `${track.top}px`;
    element.style.height = `${track.height}px`;
    thumb.style.height = `${metrics.height}px`;
    thumb.style.top = `${metrics.top}px`;
    element.setAttribute("aria-valuemax", String(metrics.maxScroll));
    element.setAttribute("aria-valuenow", String(Math.round(metrics.position)));
  };
  const onScroll = () => {
    update();
    element.classList.add("visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => element.classList.remove("visible"), 1000);
  };
  const scrollToPointer = (clientY: number) => {
    const travel = track.height - metrics.height;
    if (travel > 0)
      window.scrollTo(
        0,
        ((clientY - track.top - (dragOffset ?? 0)) / travel) *
          metrics.maxScroll,
      );
  };
  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    dragOffset =
      event.target === thumb
        ? event.clientY - track.top - metrics.top
        : metrics.height / 2;
    element.setPointerCapture(event.pointerId);
    scrollToPointer(event.clientY);
    event.preventDefault();
  };
  const onPointerMove = (event: PointerEvent) => {
    if (dragOffset !== undefined) scrollToPointer(event.clientY);
  };
  const endDrag = () => {
    dragOffset = undefined;
  };
  const onKeyDown = (event: KeyboardEvent) => {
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
  };
  const observer = new ResizeObserver(update);
  observed.forEach((target) => observer.observe(target));
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", update);
  element.addEventListener("pointerdown", onPointerDown);
  element.addEventListener("pointermove", onPointerMove);
  element.addEventListener("pointerup", endDrag);
  element.addEventListener("pointercancel", endDrag);
  element.addEventListener("lostpointercapture", endDrag);
  element.addEventListener("keydown", onKeyDown);
  update();
  return () => {
    observer.disconnect();
    clearTimeout(hideTimer);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", update);
    element.removeEventListener("pointerdown", onPointerDown);
    element.removeEventListener("pointermove", onPointerMove);
    element.removeEventListener("pointerup", endDrag);
    element.removeEventListener("pointercancel", endDrag);
    element.removeEventListener("lostpointercapture", endDrag);
    element.removeEventListener("keydown", onKeyDown);
    thumb.remove();
  };
}

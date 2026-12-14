import type { PropsWithChildren, RefObject } from "react";

interface PanelTabPanelProps extends PropsWithChildren {
  id: string;
  className: string;
  labelledBy: string;
  hidden: boolean;
  panelRef?: RefObject<HTMLElement | null>;
}

/**
 * Renders a labeled panel for a dashboard tab.
 * @param param1 The tab panel properties.
 * @param param1.id The panel element identifier.
 * @param param1.className The panel CSS class.
 * @param param1.labelledBy The identifier of the labeling tab.
 * @param param1.hidden Whether the panel is hidden.
 * @param param1.panelRef An optional reference to the panel element.
 * @param param1.children The panel content.
 * @returns The tab panel section.
 * @environment node
 */
export function PanelTabPanel({
  id,
  className,
  labelledBy,
  hidden,
  panelRef,
  children,
}: PanelTabPanelProps) {
  return (
    <section
      ref={panelRef}
      id={id}
      className={className}
      role="tabpanel"
      aria-labelledby={labelledBy}
      hidden={hidden}
    >
      {children}
    </section>
  );
}

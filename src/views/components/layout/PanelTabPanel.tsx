import type { PropsWithChildren, RefObject } from "react";

interface PanelTabPanelProps extends PropsWithChildren {
  id: string;
  className: string;
  labelledBy: string;
  hidden: boolean;
  panelRef?: RefObject<HTMLElement | null>;
}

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

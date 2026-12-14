import type { ComponentPropsWithoutRef } from "react";

interface PanelCardProps extends ComponentPropsWithoutRef<"section"> {
  className?: string;
}

/**
 * Renders a section using the panel card style.
 * @param param1 The section properties.
 * @param param1.className The CSS class for the section.
 * @returns The panel card section.
 * @environment node
 */
export function PanelCard({
  className = "content-card",
  ...props
}: PanelCardProps) {
  return <section className={className} {...props} />;
}

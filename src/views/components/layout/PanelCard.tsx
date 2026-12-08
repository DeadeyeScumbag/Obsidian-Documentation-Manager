import type { ComponentPropsWithoutRef } from "react";

interface PanelCardProps extends ComponentPropsWithoutRef<"section"> {
  className?: string;
}

export function PanelCard({
  className = "content-card",
  ...props
}: PanelCardProps) {
  return <section className={className} {...props} />;
}

import type { CSSProperties, HTMLAttributes } from "react";
import { cn } from "@/lib/ui/cn";

export function PageContainer({
  width = "wide",
  className,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  width?: "wide" | "reading" | "form";
}) {
  return (
    <div
      className={cn("ui-page", className)}
      style={
        { "--page-width": `var(--layout-${width})`, ...style } as CSSProperties
      }
      {...props}
    />
  );
}

export function Stack({
  gap = "regular",
  className,
  style,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  gap?: "tight" | "compact" | "regular" | "relaxed" | "section";
}) {
  const spacing = {
    tight: "--space-2",
    compact: "--space-3",
    regular: "--space-4",
    relaxed: "--space-6",
    section: "--section-gap",
  };
  return (
    <div
      className={cn("ui-stack", className)}
      style={
        { "--stack-gap": `var(${spacing[gap]})`, ...style } as CSSProperties
      }
      {...props}
    />
  );
}

import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  neonBorder?: boolean;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hoverable = false, neonBorder = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "glass-panel rounded-2xl p-6",
          hoverable && "glass-panel-hover cursor-pointer",
          neonBorder && "neon-border",
          className
        )}
        {...props}
      />
    );
  }
);
GlassCard.displayName = "GlassCard";

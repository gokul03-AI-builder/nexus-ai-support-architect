import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface GlowingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent";
  isLoading?: boolean;
}

export const GlowingButton = forwardRef<HTMLButtonElement, GlowingButtonProps>(
  ({ className, variant = "primary", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = "relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 overflow-hidden group flex items-center justify-center gap-2";
    
    const variants = {
      primary: "bg-primary/90 hover:bg-primary text-white shadow-md hover:shadow-lg border border-primary/20",
      secondary: "glass-panel hover:bg-white text-gray-900 border-gray-200",
      accent: "bg-accent/90 hover:bg-accent text-white shadow-md hover:shadow-lg border border-accent/20",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          variants[variant],
          (disabled || isLoading) && "opacity-50 cursor-not-allowed transform-none hover:shadow-none",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
        <span className="relative z-10 flex items-center gap-2">
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {children}
        </span>
      </button>
    );
  }
);
GlowingButton.displayName = "GlowingButton";
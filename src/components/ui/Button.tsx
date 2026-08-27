import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-sans text-xs tracking-widest uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta disabled:opacity-50 disabled:pointer-events-none min-h-[44px] min-w-[44px] px-6 py-3 cursor-pointer";

    const variants = {
      primary: "bg-terracotta text-white hover:bg-terracotta-hover border border-terracotta",
      secondary: "bg-deep-olive text-limewash hover:bg-deep-olive/90 border border-deep-olive",
      outline: "bg-transparent text-deep-olive border border-sand-grey hover:border-deep-olive hover:bg-sand-light/40",
      ghost: "bg-transparent text-deep-olive hover:bg-sand-light/50 border border-transparent",
      link: "bg-transparent text-terracotta underline-offset-4 hover:underline p-0 min-h-0 min-w-0 border-none",
    };

    const sizes = {
      sm: "text-[11px] px-4 py-2 min-h-[40px]",
      md: "text-xs px-6 py-3 min-h-[44px]",
      lg: "text-sm px-8 py-4 min-h-[48px]",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

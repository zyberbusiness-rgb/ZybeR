import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "subtle";

export function Badge({
  className,
  variant = "outline",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  const variantClasses: Record<Variant, string> = {
    solid: "bg-gradient-to-r from-purple-600 to-purple-500 text-white",
    outline: "border border-purple-500/40 text-purple-300 bg-purple-500/5",
    subtle: "bg-white/5 text-muted border border-white/10",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wider",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}

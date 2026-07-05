"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { cn } from "@/lib/utils";

interface CalBookingProps {
  calLink: string;
  namespace?: string;
  className?: string;
}

export function CalBooking({ calLink, namespace = "reservar-llamada", className }: CalBookingProps) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace });
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          dark: { "cal-brand": "#8b5cf6" },
          light: { "cal-brand": "#8b5cf6" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, [namespace]);

  return (
    <div
      className={cn(
        "glow-border shadow-glow-lg glass relative overflow-hidden rounded-[28px]",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-3 backdrop-blur-md">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-purple-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-purple-400/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[11px] tracking-wide text-muted">
          reservar_llamada.cal
        </span>
      </div>

      <Cal
        namespace={namespace}
        calLink={calLink}
        style={{ width: "100%", height: "auto", minHeight: "500px" }}
        className="pt-12"
        config={{ layout: "month_view", theme: "dark" }}
      />
    </div>
  );
}

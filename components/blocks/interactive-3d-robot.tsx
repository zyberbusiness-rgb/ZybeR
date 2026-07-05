"use client";

import dynamic from "next/dynamic";
import { Suspense, useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 20,
  });

  useEffect(() => {
    if (loaded) return;
    const timeout = setTimeout(() => setFailed(true), 20000);
    return () => clearTimeout(timeout);
  }, [loaded]);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn("relative w-full h-full", className)}
    >
      {!loaded && !failed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-20 w-20">
            <div className="absolute inset-0 rounded-full bg-purple-500/30 blur-2xl animate-pulse-glow" />
            <div className="absolute inset-3 rounded-full border-2 border-purple-400/30 border-t-purple-400 animate-spin-slow" />
          </div>
        </div>
      )}

      {failed && (
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <p className="text-sm text-muted font-mono">
            No se pudo cargar la escena 3D.
          </p>
        </div>
      )}

      {!failed && (
        <Suspense fallback={null}>
          <Spline
            scene={scene}
            onLoad={() => setLoaded(true)}
            className={cn(
              "w-full h-full transition-opacity duration-700",
              loaded ? "opacity-100" : "opacity-0"
            )}
          />
        </Suspense>
      )}
    </motion.div>
  );
}

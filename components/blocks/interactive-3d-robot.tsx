"use client";

import dynamic from "next/dynamic";
import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useFinePointer } from "@/lib/use-fine-pointer";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
  loading: () => null,
});

// Spline throws (e.g. "Failed to fetch" when its CDN is unreachable) instead
// of rejecting gracefully, so a plain try/catch can't catch it — only a real
// error boundary can, otherwise the whole page crashes.
class SplineErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [imgError, setImgError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isFinePointer = useFinePointer();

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

  // Touch / coarse-pointer devices (phones, tablets) get a lightweight static
  // image of the robot instead of the live Spline WebGL scene, which lags on
  // low-end mobile GPUs. If the image is missing it falls back to the cheap
  // animated glow. Desktop keeps the full interactive 3D scene below.
  if (!isFinePointer) {
    return (
      <div className={cn("relative w-full h-full", className)}>
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/robot-mobile.png"
            alt="Asistente robot de ZybeR"
            draggable={false}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center select-none pointer-events-none"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-24 w-24">
              <div className="absolute inset-0 rounded-full bg-purple-500/25 blur-2xl animate-pulse-glow" />
              <div className="absolute inset-0 rounded-full border border-purple-400/30 bg-purple-500/10" />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={isFinePointer ? handleMouseMove : undefined}
      onMouseLeave={isFinePointer ? handleMouseLeave : undefined}
      style={isFinePointer ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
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
        <SplineErrorBoundary onError={() => setFailed(true)}>
          <Suspense fallback={null}>
            <Spline
              scene={scene}
              onLoad={() => setLoaded(true)}
              renderOnDemand
              className={cn(
                "w-full h-full transition-opacity duration-700",
                loaded ? "opacity-100" : "opacity-0",
                // Touch devices: scene renders and is visible, but never
                // receives pointer/touch input — no drag-rotate, no pinch
                // zoom, and no touch listeners left to fight native scroll.
                // renderOnDemand also means it only re-renders on an actual
                // interaction, so with input blocked it paints once and
                // goes idle instead of looping every frame during scroll.
                !isFinePointer && "pointer-events-none touch-none select-none"
              )}
            />
          </Suspense>
        </SplineErrorBoundary>
      )}
    </motion.div>
  );
}

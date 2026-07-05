"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { InteractiveRobotSpline } from "@/components/blocks/interactive-3d-robot";
import { buttonClasses } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";

const TRUST_ITEMS = [
  "Procesos optimizados",
  "Soluciones a medida",
  "Eficiencia +40%",
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-grid bg-noise pt-36 pb-20 md:pt-44 md:pb-28"
    >
      {/* background glow orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-purple-700/25 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-[380px] w-[380px] rounded-full bg-purple-500/20 blur-[110px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* left column */}
        <Reveal>
          <Badge variant="outline" className="mb-6">
            <Sparkles size={12} className="text-purple-400" />
            Automatización · IA · Sitios web
          </Badge>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance md:text-5xl lg:text-6xl">
            <span className="text-gradient">Automatiza tu negocio</span>
            <br />
            <span className="text-white">con Inteligencia Artificial</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Procesos optimizados, soluciones a medida y una mejora real de
            eficiencia. ZybeR conecta agentes de IA, automatizaciones e
            integraciones para que tu negocio trabaje solo — ahora también con
            un editor de sitios web incluido.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#contacto" className={buttonClasses("primary", "lg")}>
              Reservar llamada
              <ArrowRight size={18} />
            </a>
            <a href="#servicios" className={buttonClasses("outline", "lg")}>
              Ver servicios
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {TRUST_ITEMS.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-muted">
                <Zap size={14} className="text-purple-400" />
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        {/* right column — robot container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="glow-border shadow-glow-lg glass relative aspect-[4/5] w-full overflow-hidden rounded-[28px] sm:aspect-square">
            <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-3 backdrop-blur-md">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-purple-400/50" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-[11px] tracking-wide text-muted">
                zyber_ai_assistant.spline
              </span>
            </div>

            <InteractiveRobotSpline
              scene={ROBOT_SCENE_URL}
              className="absolute inset-0 pt-12"
            />
          </div>

          {/* floating chip */}
          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="glass shadow-glow-sm absolute -bottom-6 -right-4 hidden items-center gap-2 rounded-full px-4 py-2 sm:flex"
          >
            <Sparkles size={14} className="text-purple-400" />
            <span className="font-mono text-xs text-foreground/90">Automatización IA</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { Target, Eye } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function About() {
  return (
    <section id="nosotros" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-800/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Sobre nosotros
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            Democratizando el acceso a la Inteligencia Artificial
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal className="glass rounded-2xl p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Target size={22} />
            </div>
            <h3 className="font-display text-xl font-semibold text-white">Misión</h3>
            <p className="mt-3 text-muted leading-relaxed">
              Democratizar el acceso a la Inteligencia Artificial, llevando
              automatización de nivel empresarial a negocios de cualquier
              tamaño, sin fricción ni complejidad técnica.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-2xl p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Eye size={22} />
            </div>
            <h3 className="font-display text-xl font-semibold text-white">Visión</h3>
            <p className="mt-3 text-muted leading-relaxed">
              Un futuro donde cada negocio opera de forma inteligente y sin
              fricciones, con la IA trabajando en segundo plano las 24 horas
              del día.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

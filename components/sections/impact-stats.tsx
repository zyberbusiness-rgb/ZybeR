"use client";

import { Counter } from "@/components/motion/counter";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

const STATS = [
  { value: 40, suffix: "%", label: "Ahorro de tiempo" },
  { value: 3, suffix: "x", label: "Productividad multiplicada" },
  { value: 24, suffix: "/7", label: "Disponibilidad de agentes IA" },
  { value: 95, suffix: "%", label: "Satisfacción de clientes" },
];

export function ImpactStats() {
  return (
    <section className="relative border-y border-white/5 bg-surface/40 py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <RevealGroup className="grid grid-cols-2 gap-8 md:grid-cols-4" stagger={0.1}>
          {STATS.map((stat) => (
            <RevealItem key={stat.label} className="text-center">
              <div className="font-display text-3xl font-semibold text-gradient md:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-xs text-muted md:text-sm">{stat.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

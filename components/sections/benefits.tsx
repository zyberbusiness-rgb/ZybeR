"use client";

import { Clock, GitBranch, TrendingUp } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const BENEFITS = [
  {
    icon: Clock,
    title: "Ahorro de tiempo",
    description:
      "Automatiza tareas repetitivas y libera horas de trabajo manual cada semana para enfocarte en lo importante.",
  },
  {
    icon: GitBranch,
    title: "Eficiencia operativa",
    description:
      "Flujos de trabajo inteligentes que conectan tus herramientas y eliminan cuellos de botella en tus procesos.",
  },
  {
    icon: TrendingUp,
    title: "Productividad 24/7",
    description:
      "Agentes de IA disponibles todo el día multiplican la capacidad de respuesta de tu negocio sin descanso.",
  },
];

export function Benefits() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Beneficios
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            Resultados que se sienten desde el primer mes
          </h2>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.12}>
          {BENEFITS.map((benefit) => (
            <RevealItem key={benefit.title}>
              <Card className="group h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500/20">
                  <benefit.icon size={22} />
                </div>
                <CardTitle>{benefit.title}</CardTitle>
                <CardDescription className="mt-3">{benefit.description}</CardDescription>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

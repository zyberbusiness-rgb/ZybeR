"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stethoscope, Scale, Building2, Flower2, Briefcase, Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const SECTORS = [
  {
    icon: Stethoscope,
    label: "Clínicas",
    description:
      "Reduce las ausencias y libera a tu equipo de recepción con agentes que gestionan pacientes las 24 horas.",
    points: [
      "Recordatorios automáticos por WhatsApp",
      "Confirmación y reprogramación de citas 24/7",
      "Historiales conectados a tu CRM",
    ],
  },
  {
    icon: Scale,
    label: "Abogados",
    description:
      "Prioriza los casos que realmente importan mientras la IA filtra y organiza cada nueva consulta.",
    points: [
      "Calificación automática de nuevos casos",
      "Agenda de consultas sin fricción",
      "Seguimiento de expedientes automatizado",
    ],
  },
  {
    icon: Building2,
    label: "Inmobiliarias",
    description:
      "Responde a cada lead de portal inmobiliario en segundos, antes de que elija a la competencia.",
    points: [
      "Respuesta instantánea a leads de portales",
      "Agenda de visitas automática",
      "Seguimiento de clientes potenciales",
    ],
  },
  {
    icon: Flower2,
    label: "Centros de estética",
    description:
      "Llena tu agenda y reduce cancelaciones con recordatorios inteligentes y reservas sin fricción.",
    points: [
      "Reservas online 24/7",
      "Recordatorios que reducen ausencias",
      "Gestión de fidelización de clientes",
    ],
  },
  {
    icon: Briefcase,
    label: "Otros negocios",
    description:
      "Si tu negocio atiende clientes todos los días, hay un proceso que podemos automatizar por ti.",
    points: [
      "Automatización a medida de tu proceso",
      "Atención al cliente con IA",
      "Integración con tus herramientas actuales",
    ],
  },
];

export function Industries() {
  const [active, setActive] = useState(0);
  const sector = SECTORS[active];

  return (
    <section className="relative border-y border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Sectores
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            Diseñado para negocios que atienden clientes todos los días
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-1 gap-4 md:grid-cols-[280px_1fr] md:gap-6">
          <div className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-2 md:overflow-visible md:pb-0">
            {SECTORS.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setActive(i)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-300 md:shrink",
                  i === active
                    ? "border-purple-500/40 bg-gradient-to-r from-purple-600/20 to-purple-500/5 text-white shadow-glow-sm"
                    : "border-transparent text-foreground/60 hover:bg-white/5 hover:text-white"
                )}
              >
                <s.icon
                  size={18}
                  className={cn(i === active ? "text-purple-400" : "text-foreground/40")}
                />
                <span className="whitespace-nowrap md:whitespace-normal">{s.label}</span>
              </button>
            ))}
          </div>

          <div className="glass relative rounded-2xl p-8 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sector.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 shadow-glow-sm">
                  <sector.icon size={26} />
                </div>

                <h3 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  {sector.label}
                </h3>
                <p className="mt-3 max-w-xl text-muted">{sector.description}</p>

                <ul className="mt-6 flex flex-col gap-3">
                  {sector.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-foreground/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-purple-400">
                        <Check size={12} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

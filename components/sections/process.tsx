"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, CalendarCheck, Database, Receipt } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const STEPS = [
  {
    icon: MessageCircle,
    title: "Automatización de WhatsApp",
    description:
      "Tus clientes escriben y un agente IA responde al instante, filtra consultas y agenda seguimientos.",
  },
  {
    icon: CalendarCheck,
    title: "Agendamiento de citas",
    description:
      "Reservas automáticas sincronizadas con tu calendario, sin choques de horario ni idas y vueltas manuales.",
  },
  {
    icon: Database,
    title: "Integración con tu CRM",
    description:
      "Cada conversación y cita se registra automáticamente donde ya gestionas tus clientes.",
  },
  {
    icon: Receipt,
    title: "Automatización de facturación",
    description:
      "Genera y envía facturas de forma automática al completarse cada servicio o cita.",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="proceso" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <Reveal className="mx-auto mb-16 max-w-xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Proceso
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            De la primera conversación a la factura, todo automático
          </h2>
        </Reveal>

        <div ref={ref} className="relative pl-14 md:pl-20">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-white/10 md:left-7" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-5 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-purple-400 to-purple-700 md:left-7"
          />

          <div className="flex flex-col gap-14">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05} className="relative">
                <div className="absolute -left-14 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/40 bg-surface text-purple-300 shadow-glow-sm md:-left-20 md:h-14 md:w-14">
                  <step.icon size={20} />
                </div>
                <span className="font-mono text-xs text-purple-400">
                  Paso {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-1 text-xl font-semibold text-white md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm text-muted md:text-base">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

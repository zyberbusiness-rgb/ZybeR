"use client";

import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const TESTIMONIALS = [
  {
    quote:
      "Desde que automatizamos la agenda con ZybeR dejamos de perder citas por falta de seguimiento. El equipo recupera horas cada semana.",
    name: "Dra. Camila Rojas",
    role: "Clínica dental",
  },
  {
    quote:
      "El agente de WhatsApp califica cada lead antes de que lleguen a nosotros. Cerramos más visitas con menos esfuerzo.",
    name: "Marcos Aguilar",
    role: "Inmobiliaria",
  },
  {
    quote:
      "La atención 24/7 cambió por completo cómo gestionamos reservas. Nuestros clientes lo notan desde el primer mensaje.",
    name: "Valentina Soto",
    role: "Centro de estética",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Testimonios
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            Negocios que ya trabajan con nosotros
          </h2>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.12}>
          {TESTIMONIALS.map((t) => (
            <RevealItem key={t.name}>
              <Card className="h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow-sm">
                <div className="flex gap-1 text-purple-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-foreground/85 md:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

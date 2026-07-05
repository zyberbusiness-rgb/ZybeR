"use client";

import { CalBooking } from "@/components/blocks/cal-booking";
import { Reveal } from "@/components/motion/reveal";

// TODO: reemplazar con tu enlace real de Cal.com (ej. "zyber/llamada-30min").
const CAL_LINK = "zyber-fljnls/30min";

export function Contact() {
  return (
    <section id="contacto" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-purple-700/15 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Contacto
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            ¿Listo para automatizar tu negocio?
          </h2>
          <p className="mt-4 text-muted">
            Elige un horario que te convenga y hablamos. Respondemos cualquier
            duda en menos de 24 horas.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <CalBooking calLink={CAL_LINK} />
        </Reveal>
      </div>
    </section>
  );
}

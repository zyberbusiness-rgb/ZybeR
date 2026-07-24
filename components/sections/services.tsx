"use client";

import { Workflow, Bot, Plug, LayoutTemplate, ArrowUpRight } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    icon: LayoutTemplate,
    title: "Editor de sitios web",
    description:
      "Diseña, edita y publica tu sitio web. Bloques listos para usar, sin código y con el mismo estilo premium de tu marca.",
    tags: ["Editor visual", "Plantillas IA", "Publicación 1-click"],
    featured: true,
  },
  {
    icon: Workflow,
    title: "Automatización",
    description:
      "Flujos, procesos y tareas conectados de punta a punta para que tu operación funcione sin intervención manual.",
    tags: ["Workflows", "Procesos", "Tareas"],
    featured: false,
  },
  {
    icon: Bot,
    title: "Agentes IA",
    description:
      "Chatbots y asistentes entrenados para atender a tus clientes con precisión, disponibles todos los días del año.",
    tags: ["Chatbots", "Asistentes", "Soporte 24/7"],
    featured: false,
  },
  {
    icon: Plug,
    title: "Integraciones",
    description:
      "Conecta las herramientas que ya usas: mensajería, agenda, gestión de clientes y facturación en un mismo lugar.",
    tags: ["WhatsApp", "Calendario", "CRM", "Facturación"],
    featured: false,
  },
];

export function Services() {
  return (
    <section id="servicios" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-purple-400">
            Servicios
          </span>
          <h2 className="font-display mt-4 text-3xl font-semibold md:text-4xl">
            Todo lo que tu negocio necesita para operar
          </h2>
          <p className="mt-4 text-muted">
            Automatización, agentes inteligentes, integraciones — y ahora también
            tu propio sitio web, editado con inteligencia artificial.
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {SERVICES.map((service) => (
            <RevealItem key={service.title} className={cn(service.featured && "lg:col-span-2")}>
              <TiltCard className="h-full">
                <Card
                  className={cn(
                    "group relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5",
                    service.featured
                      ? "glow-border shadow-glow bg-gradient-to-br from-purple-900/30 via-surface to-surface"
                      : "hover:shadow-glow-sm"
                  )}
                >
                  {service.featured && (
                    <Badge variant="solid" className="absolute right-6 top-6">
                      Nuevo
                    </Badge>
                  )}

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500/20">
                    <service.icon size={22} />
                  </div>

                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription className="mt-3 max-w-md">
                    {service.description}
                  </CardDescription>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <Badge key={tag} variant="subtle">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {service.featured ? (
                    <a
                      href="/ejemplos/index.html"
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 mt-6 flex w-fit items-center gap-1.5 text-sm font-medium text-purple-300 transition-colors hover:text-purple-200"
                    >
                      Ver ejemplos
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-purple-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Saber más
                      <ArrowUpRight size={15} />
                    </div>
                  )}
                </Card>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

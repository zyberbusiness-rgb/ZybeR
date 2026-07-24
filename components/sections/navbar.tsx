"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LayoutGrid } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre nosotros", href: "#nosotros" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 md:px-6 transition-all duration-300",
            scrolled
              ? "bg-surface border border-white/10 h-14 shadow-glow-sm"
              : "h-16 bg-transparent"
          )}
        >
          <a href="#inicio" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo-zyber.png"
              alt="ZybeR"
              width={110}
              height={28}
              priority
              className="h-7 w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-white transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/ejemplos/index.html"
              target="_blank"
              rel="noreferrer"
              aria-label="Ver ejemplos de sitios web"
              title="Ver ejemplos"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-foreground/70 transition-colors hover:border-purple-500/50 hover:text-purple-300"
            >
              <LayoutGrid size={17} />
            </a>
            <a href="#contacto" className={buttonClasses("primary", "sm")}>
              Reservar llamada
            </a>
          </div>

          <button
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-4 mt-2 overflow-hidden rounded-2xl bg-surface border border-white/10 shadow-glow-sm"
          >
            <nav className="flex flex-col gap-1 p-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground/80 hover:bg-white/5 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/ejemplos/index.html"
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground/80 hover:bg-white/5 hover:text-white transition-colors"
              >
                <LayoutGrid size={17} className="text-purple-400" />
                Ver ejemplos
              </a>
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className={cn(buttonClasses("primary", "md"), "mt-2 w-full")}
              >
                Reservar llamada
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import Image from "next/image";
import { Mail } from "lucide-react";

const LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre nosotros", href: "#nosotros" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 md:px-8 lg:flex-row lg:justify-between">
        <a href="#inicio" className="flex items-center gap-2">
          <Image src="/logo-zyber.png" alt="ZybeR" width={100} height={26} className="h-6 w-auto" />
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="mailto:zyber.business@gmail.com"
          className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
        >
          <Mail size={15} className="text-purple-400" />
          zyber.business@gmail.com
        </a>
      </div>

      <p className="mt-10 text-center text-xs text-muted/70">
        © {new Date().getFullYear()} ZybeR. Todos los derechos reservados.
      </p>
    </footer>
  );
}

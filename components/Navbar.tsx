"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#nosotros", label: "Nosotros", index: "01" },
  { href: "#servicios", label: "Servicios", index: "02" },
  { href: "#galeria", label: "Galería", index: "06" },
  { href: "#equipo", label: "Equipo", index: "05" },
  { href: "#contacto", label: "Contacto", index: "09" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-primary/15 bg-light">
        <div
          className="flex items-center justify-between gap-3 px-4 max-w-6xl mx-auto"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            height: "calc(3.5rem + env(safe-area-inset-top))",
          }}
        >
          <Link
            href="#inicio"
            className="flex items-center gap-2.5 min-h-11 shrink-0"
            onClick={() => setIsOpen(false)}
          >
            <Image
              src="/logo.png"
              alt=""
              width={80}
              height={40}
              className="h-8 w-auto"
            />
            <span className="font-display text-base font-semibold tracking-tight text-primary">
              Torhann
            </span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Secciones"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-display text-[0.7rem] uppercase tracking-[0.16em] text-primary/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contacto"
            className="hidden lg:inline-flex btn btn-primary btn-sm"
          >
            Cotizar
          </Link>

          <button
            type="button"
            className="lg:hidden flex items-center justify-center size-11 border border-primary/20 text-primary"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="menu-movil"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {isOpen ? (
        <div
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="lg:hidden fixed inset-0 z-40 bg-primary text-light"
          style={{
            paddingTop: "calc(3.5rem + env(safe-area-inset-top))",
            paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
          }}
        >
          <div className="flex h-full flex-col px-5 pt-6">
            <p className="section-kicker text-highlight mb-8">
              <span className="tabular-nums tracking-[0.22em]">00</span>
              Índice
            </p>
            <nav className="flex flex-col gap-1" aria-label="Secciones">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-baseline gap-4 min-h-14 border-b border-light/15 py-3"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="font-display text-[0.65rem] tabular-nums tracking-[0.2em] text-highlight w-8 shrink-0">
                    {link.index}
                  </span>
                  <span className="font-display text-2xl font-semibold tracking-tight">
                    {link.label}
                  </span>
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-8 space-y-3">
              <a href="tel:3028404105" className="block text-sm text-light/70">
                302 840 4105
              </a>
              <Link
                href="#contacto"
                className="btn btn-primary btn-lg w-full"
                onClick={() => setIsOpen(false)}
              >
                Solicitar cotización
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

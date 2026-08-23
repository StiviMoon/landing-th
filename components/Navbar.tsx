"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#servicios", label: "Servicios" },
    { href: "#galeria", label: "Galería" },
    { href: "#equipo", label: "Equipo" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full border-b border-primary/10 bg-light/95 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="#inicio" className="flex items-center gap-3 min-h-11">
            <Image
              src="/logo.png"
              alt="Torhann Ingeniería"
              width={80}
              height={40}
              className="h-9 w-auto"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-primary">
              Torhann
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-primary/80 transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:text-highlight"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link href="#contacto" className="btn btn-primary btn-sm">
              Contáctanos
            </Link>
          </div>

          <button
            className="lg:hidden flex items-center justify-center size-11"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-primary/10 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-primary"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contacto"
              className="block mx-3 mt-2 btn btn-primary btn-md text-center"
              onClick={() => setIsOpen(false)}
            >
              Contáctanos
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

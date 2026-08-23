import Link from "next/link";
import Image from "next/image";
import { Instagram, Globe, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Obras y Diseño", href: "#servicios" },
    { name: "Consultoría Especializada", href: "#servicios" },
    { name: "Sostenibilidad", href: "#servicios" },
    { name: "Drones y Geoespacial", href: "#servicios" },
    { name: "Marketing Digital", href: "#servicios" },
    { name: "Capacitación Empresarial", href: "#servicios" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/torhann.ingenieriasas",
      icon: Instagram,
    },
    {
      name: "Sitio Web",
      href: "https://www.torhanningenieriasas.com",
      icon: Globe,
    },
    {
      name: "Email",
      href: "mailto:torhanningenieriasas@gmail.com",
      icon: Mail,
    },
    {
      name: "Teléfono",
      href: "tel:3028404105",
      icon: Phone,
    },
  ];

  return (
    <footer className="bg-primary text-light">
      <div className="container mx-auto px-4 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <Image
              src="/logotC.png"
              alt="Torhann Ingeniería S.A.S."
              width={180}
              height={72}
              className="object-contain mb-4 w-40 md:w-48"
            />
            <p className="text-light/75 text-sm md:text-base leading-relaxed max-w-md">
              Soluciones innovadoras y resultados reales en ingeniería civil,
              ambiental y agroindustrial.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                const external =
                  social.name !== "Teléfono" && social.name !== "Email";
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="size-11 border border-light/20 flex items-center justify-center text-light/80"
                    aria-label={social.name}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.16em] mb-5">
              Servicios
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-light/75 text-sm hover:text-light"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.16em] mb-5">
              Contacto
            </h3>
            <div className="space-y-4 text-sm text-light/75">
              <p>
                <a href="tel:3028404105" className="hover:text-light">
                  302 840 4105
                </a>
                <br />
                <a href="tel:3148176370" className="hover:text-light">
                  314 817 6370
                </a>
              </p>
              <p>
                <a
                  href="mailto:torhanningenieriasas@gmail.com"
                  className="hover:text-light"
                >
                  torhanningenieriasas@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="https://www.instagram.com/Torhann.ingenieriasas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-light"
                >
                  @Torhann.ingenieriasas
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-light/15 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-light/55">
          <p>
            © {new Date().getFullYear()} Torhann Ingeniería S.A.S. Todos los
            derechos reservados.
          </p>
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              Soporte 24/7
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Colombia
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

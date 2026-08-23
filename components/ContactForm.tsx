"use client";

import { useState } from "react";
import { Mail, Phone, Instagram, Globe, Clock } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { buildQuoteWhatsAppMessage, openWhatsApp } from "@/lib/whatsapp";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusText, setStatusText] = useState("");

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!formData.name.trim()) next.name = "Escribe tu nombre completo.";
    if (!formData.phone.trim()) next.phone = "Indica un teléfono de contacto.";
    if (!formData.email.trim()) {
      next.email = "Escribe tu correo.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = "Usa un correo con formato válido, por ejemplo nombre@empresa.com.";
    }
    if (!formData.message.trim()) {
      next.message = "Describe el proyecto en al menos una frase.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(first)?.focus();
      return;
    }

    openWhatsApp(buildQuoteWhatsAppMessage(formData));
    setStatus("success");
    setStatusText("WhatsApp se abre con el mensaje listo. Envíalo para que el equipo lo reciba.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name as keyof FieldErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Teléfonos",
      content: (
        <div className="space-y-1">
          <a href="tel:3028404105" className="block hover:underline">
            302 840 4105
          </a>
          <a href="tel:3148176370" className="block hover:underline">
            314 817 6370
          </a>
        </div>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <a href="mailto:torhanningenieriasas@gmail.com" className="hover:underline">
          torhanningenieriasas@gmail.com
        </a>
      ),
    },
    {
      icon: Globe,
      title: "Sitio web",
      content: (
        <a
          href="https://www.torhanningenieriasas.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          www.torhanningenieriasas.com
        </a>
      ),
    },
    {
      icon: Instagram,
      title: "Instagram",
      content: (
        <a
          href="https://www.instagram.com/Torhann.ingenieriasas"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          @Torhann.ingenieriasas
        </a>
      ),
    },
  ];

  return (
    <section
      id="contacto"
      className="section-y bg-light"
      aria-label="Contactar a Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="09"
          kicker="Contacto"
          title="Hablemos de tu proyecto"
        >
          Cuéntanos qué necesitas y convertimos la idea en una propuesta
          ejecutable en Colombia.
        </SectionHeading>

        <div className="grid lg:grid-cols-2 max-w-6xl mx-auto gap-8 lg:gap-16 items-start">
          <section className="order-2 lg:order-1">
            <ul className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <li key={info.title} className="flex gap-4">
                    <Icon
                      className="h-5 w-5 text-highlight shrink-0 mt-0.5"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                    <div>
                      <h4 className="font-display text-sm font-semibold text-primary uppercase tracking-[0.12em]">
                        {info.title}
                      </h4>
                      <div className="mt-1 text-sm text-muted break-words">{info.content}</div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <aside className="mt-10 border-t border-primary/12 pt-6">
              <h4 className="font-display font-semibold text-primary flex items-center gap-2">
                <Clock className="h-4 w-4 text-highlight" aria-hidden />
                Acompañamiento
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>Soporte técnico 24/7</li>
                <li>Consultoría de lunes a viernes</li>
                <li>Seguimiento permanente</li>
              </ul>
              <p className="mt-4 text-sm text-muted">
                Respuesta en menos de 24 horas con una propuesta para Colombia.
              </p>
            </aside>
          </section>

          <section className="order-1 lg:order-2 border border-primary/12 bg-background p-6 md:p-10">
            <h3 className="font-display text-xl md:text-2xl font-semibold text-primary mb-2">
              Solicitar cotización
            </h3>
            <p className="text-sm text-muted mb-8 max-w-md">
              Completa los datos y se abre WhatsApp con el mensaje ya redactado
              hacia +57 314 817 6370.
            </p>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-primary mb-1">
                    Nombre completo
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nombre y apellido"
                    className="input"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby="name-msg"
                  />
                  <p id="name-msg" className="field-msg">
                    {errors.name}
                  </p>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-primary mb-1">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Número de contacto"
                    className="input"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby="phone-msg"
                  />
                  <p id="phone-msg" className="field-msg">
                    {errors.phone}
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-primary mb-1">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@empresa.com"
                  className="input"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="email-msg"
                />
                <p id="email-msg" className="field-msg">
                  {errors.email}
                </p>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-primary mb-1">
                  Describe tu proyecto
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Objetivo, ubicación y plazos del proyecto"
                  rows={4}
                  className="textarea"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby="message-msg"
                />
                <p id="message-msg" className="field-msg">
                  {errors.message}
                </p>
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full mt-4">
                Enviar por WhatsApp
              </button>
              <p
                className={`form-status mt-3 ${
                  status === "error"
                    ? "text-danger"
                    : status === "success"
                      ? "text-success"
                      : "text-muted"
                }`}
                role="status"
              >
                {statusText}
              </p>
            </form>
          </section>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contacto - Torhann Ingeniería S.A.S. Colombia",
            description:
              "Contacta con Torhann Ingeniería para servicios de ingeniería en Colombia",
            url: "https://torhanningenieriasas.com#contacto",
            mainEntity: {
              "@type": "Organization",
              name: "Torhann Ingeniería S.A.S.",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+57-302-840-4105",
                  contactType: "customer service",
                  areaServed: "CO",
                  availableLanguage: "Spanish",
                },
              ],
            },
          }),
        }}
      />
    </section>
  );
}

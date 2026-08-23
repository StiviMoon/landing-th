"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function TestimonialsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonials = [
    {
      name: "Suslym Baquero",
      role: "Administradora Productos Almopan",
      comment:
        "Los profesionales con los que cuenta Torhann Ingeniería son expertos en el tema de normatividad sanitaria y en el área de ingeniería civil. Me han ayudado en mi fábrica apuntando a objetivos que han contribuido a la organización de mi compañía.",
    },
    {
      name: "María del Pilar Londoño Cardenas",
      role: "Propietaria Empresa Pilis",
      comment:
        "Me encanta que mi empresa tenga una consultoría 10/10. El profesionalismo con que ejecutan los proyectos es excelente y me han ayudado a que la producción sea mejor que meses atrás. He contado con la estandarización de procesos de mis productos.",
    },
    {
      name: "Johana Romero Rojas",
      role: "Propietaria Agrosolar",
      comment:
        "El equipo de Torhann Ingeniería S.A.S me ha ayudado a tener un control en el área de recursos humanos. Recomiendo la consultoría y los servicios que ofrece Torhann por su profesionalismo y experiencia.",
    },
    {
      name: "Jerley Pimentel",
      role: "Propietario El Trigal Fabricación S.A.S",
      comment:
        "Agradezco inmensamente por la capacidad de sostener en mi planta la consultoría en normatividad sanitaria y el diseño de planos de la fábrica del Trigal, lo cual me ha ayudado a estandarizar los procesos y organizar la planta.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const current = testimonials[currentSlide];

  return (
    <section
      id="testimonios"
      className="section-y bg-background"
      aria-label="Testimonios de clientes de Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="08"
          kicker="Clientes"
          title="Resultados comprobados"
        >
          Organizaciones que han confiado en nuestras soluciones de ingeniería
          integral.
        </SectionHeading>

        <div className="max-w-3xl border border-primary/12 bg-light p-4 md:p-10">
          <blockquote className="min-h-[7rem] md:min-h-[8.5rem] text-sm md:text-lg text-primary leading-relaxed">
            {current.comment}
          </blockquote>
          <footer className="mt-6 border-t border-primary/10 pt-4">
            <p className="font-display font-semibold text-primary">
              {current.name}
            </p>
            <p className="text-sm text-muted mt-1">{current.role}</p>
          </footer>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              className="size-11 border border-primary/20 flex items-center justify-center"
              onClick={() =>
                setCurrentSlide(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              aria-label="Testimonio anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="size-11 border border-primary/20 flex items-center justify-center"
              onClick={() =>
                setCurrentSlide((prev) => (prev + 1) % testimonials.length)
              }
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="flex gap-2 ml-2" role="tablist">
              {testimonials.map((t, index) => (
                <button
                  key={t.name}
                  type="button"
                  className={`min-h-6 min-w-8 h-2 w-6 ${
                    index === currentSlide ? "bg-highlight" : "bg-primary/20"
                  }`}
                  aria-label={`Ver testimonio de ${t.name}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import SectionHeading from "./SectionHeading";

export default function TestimonialsSlider() {
  const testimonials = [
    {
      name: "Suslym Baquero",
      role: "Administradora, Productos Almopan",
      comment:
        "Los profesionales con los que cuenta Torhann Ingeniería son expertos en normatividad sanitaria y en ingeniería civil. Me han ayudado en mi fábrica a organizar la compañía alrededor de objetivos claros.",
    },
    {
      name: "María del Pilar Londoño Cárdenas",
      role: "Propietaria, Empresa Pilis",
      comment:
        "La consultoría es 10/10. El profesionalismo con que ejecutan los proyectos es excelente: la producción mejoró y los procesos de mis productos quedaron estandarizados.",
    },
    {
      name: "Johana Romero Rojas",
      role: "Propietaria, Agrosolar",
      comment:
        "El equipo me ha ayudado a tener control en recursos humanos. Recomiendo la consultoría y los servicios de Torhann por su profesionalismo y experiencia.",
    },
    {
      name: "Jerley Pimentel",
      role: "Propietario, El Trigal Fabricación S.A.S.",
      comment:
        "Agradezco la consultoría en normatividad sanitaria y el diseño de planos de la fábrica. Eso me permitió estandarizar procesos y organizar la planta.",
    },
  ];

  return (
    <section
      id="testimonios"
      className="section-y bg-background"
      aria-label="Testimonios de clientes de Torhann Ingeniería en Colombia"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          index="08"
          kicker="Resultados"
          title="Lo que dicen quienes ya ejecutaron"
        >
          Voces de planta y dirección, no frases genéricas de plantilla.
        </SectionHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl">
          {testimonials.map((item) => (
            <blockquote
              key={item.name}
              className="flex flex-col border border-primary/12 bg-light p-6 md:p-8 min-h-[16rem]"
            >
              <p className="flex-1 text-sm md:text-base text-primary leading-relaxed">
                {item.comment}
              </p>
              <footer className="mt-8 pt-4 border-t border-primary/10">
                <cite className="not-italic font-display font-semibold text-primary block">
                  {item.name}
                </cite>
                <p className="text-sm text-muted mt-1">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden"
      aria-label="Página principal de Torhann Ingeniería S.A.S. en Colombia"
    >
      <Image
        src="/puente.jpeg"
        alt=""
        fill
        priority
        className="object-cover"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-primary/82 blueprint-grid"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-primary/20"
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-32 text-light">
        <div className="hero-stagger max-w-3xl">
          <p className="section-kicker text-highlight">
            <span className="tabular-nums tracking-[0.22em]">00</span>
            Ingeniería · Colombia
          </p>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-white">
            Soluciones innovadoras.
            <br />
            Resultados reales.
          </h1>
          <p className="mt-6 text-base md:text-lg text-light/85 max-w-xl leading-relaxed">
            Consultoría y ejecución alineadas con estándares internacionales de
            calidad, sostenibilidad e innovación en ingeniería{" "}
            <strong className="font-medium text-white">agroindustrial</strong>,{" "}
            <strong className="font-medium text-white">civil</strong>,{" "}
            <strong className="font-medium text-white">ambiental</strong>, SST y
            recursos humanos.
          </p>
          <nav
            className="mt-8 flex flex-col sm:flex-row gap-3"
            aria-label="Acciones principales"
          >
            <Link href="#servicios" className="btn btn-lg btn-primary">
              Nuestros servicios
            </Link>
            <Link
              href="#contacto"
              className="btn btn-lg border border-light/40 text-light [@media(hover:hover)_and_(pointer:fine)]:hover:bg-light [@media(hover:hover)_and_(pointer:fine)]:hover:text-primary"
            >
              Solicitar cotización
            </Link>
          </nav>
          <dl className="mt-12 grid grid-cols-3 gap-4 max-w-lg border-t border-light/15 pt-6">
            <div>
              <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-light/55">
                País
              </dt>
              <dd className="mt-1 font-display text-sm md:text-base font-semibold">
                Colombia
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-light/55">
                Contacto
              </dt>
              <dd className="mt-1 font-display text-sm md:text-base font-semibold">
                <a href="tel:3028404105" className="underline-offset-4 hover:underline">
                  302 840 4105
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-light/55">
                Valoración
              </dt>
              <dd className="mt-1 font-display text-sm md:text-base font-semibold">
                5.0 / 5.0
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Torhann Ingeniería S.A.S.",
            description:
              "Empresa líder en servicios de ingeniería civil, ambiental y agroindustrial en Colombia",
            url: "https://torhanningenieriasas.com",
            telephone: "+57-302-840-4105",
            email: "torhanningenieriasas@gmail.com",
            address: {
              "@type": "PostalAddress",
              addressCountry: "CO",
              addressRegion: "Colombia",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "4.7110",
              longitude: "-74.0721",
            },
            areaServed: {
              "@type": "Country",
              name: "Colombia",
            },
            serviceType: [
              "Ingeniería Civil",
              "Ingeniería Ambiental",
              "Ingeniería Agroindustrial",
              "Consultoría Técnica",
              "SST",
            ],
            openingHours: "Mo-Fr 08:00-18:00",
            priceRange: "$$",
            paymentAccepted: "Cash, Credit Card, Bank Transfer",
            currenciesAccepted: "COP, USD",
          }),
        }}
      />
    </section>
  );
}

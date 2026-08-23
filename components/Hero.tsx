import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[min(100svh,40rem)] md:min-h-[100svh] items-end overflow-hidden"
      aria-label="Página principal de Torhann Ingeniería S.A.S. en Colombia"
    >
      <Image
        src="/puente.jpeg"
        alt=""
        fill
        priority
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-primary/82"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-primary/15"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-10 pt-8 md:py-32 text-light">
        <div className="hero-stagger max-w-3xl">
          <p className="section-kicker text-highlight">
            <span className="tabular-nums tracking-[0.22em]">00</span>
            Ingeniería · Colombia
          </p>
          <h1 className="mt-4 font-display text-[1.85rem] sm:text-5xl lg:text-6xl font-bold leading-[1.12] text-white">
            Soluciones innovadoras.
            <br />
            Resultados reales.
          </h1>
          <p className="mt-4 md:mt-6 text-sm sm:text-base md:text-lg text-light/85 max-w-xl leading-relaxed">
            Consultoría y ejecución con estándares internacionales en ingeniería{" "}
            <strong className="font-medium text-white">agroindustrial</strong>,{" "}
            <strong className="font-medium text-white">civil</strong>,{" "}
            <strong className="font-medium text-white">ambiental</strong>, SST y
            recursos humanos.
          </p>
          <nav
            className="mt-6 md:mt-8 flex flex-col gap-3 sm:flex-row sm:max-w-md"
            aria-label="Acciones principales"
          >
            <Link href="#servicios" className="btn btn-lg btn-primary w-full sm:w-auto">
              Nuestros servicios
            </Link>
            <Link
              href="#contacto"
              className="btn btn-lg w-full sm:w-auto border border-light/40 text-light"
            >
              Solicitar cotización
            </Link>
          </nav>
          <dl className="mt-8 md:mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 max-w-lg border-t border-light/15 pt-5">
            <div className="flex sm:block justify-between sm:justify-start gap-4">
              <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-light/55">
                País
              </dt>
              <dd className="font-display text-sm md:text-base font-semibold sm:mt-1">
                Colombia
              </dd>
            </div>
            <div className="flex sm:block justify-between sm:justify-start gap-4">
              <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-light/55">
                Contacto
              </dt>
              <dd className="font-display text-sm md:text-base font-semibold sm:mt-1">
                <a href="tel:3028404105" className="underline-offset-4">
                  302 840 4105
                </a>
              </dd>
            </div>
            <div className="flex sm:block justify-between sm:justify-start gap-4">
              <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-light/55">
                Valoración
              </dt>
              <dd className="font-display text-sm md:text-base font-semibold sm:mt-1">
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

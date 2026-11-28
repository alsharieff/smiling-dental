import { ArrowRight } from "lucide-react";
import { SERVICES } from "../../data/clinicData";

export default function ServicesSection({ prefillBooking }) {
  return (
    <section id="services" className="bg-dental-bg py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            What We Offer in Makati
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            Comprehensive Dental
            <br />
            <em className="not-italic text-dental-500">
              Services in Makati City
            </em>
          </h2>
          <p className="text-base text-gray-500 sm:text-lg">
            From routine cleanings to full mouth restorations — delivered
            with care, precision, and the latest technology, right here in
            Makati.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="relative overflow-hidden rounded-3xl border border-dental-50/40 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-dental-500/15"
            >
              {/* Service Image (optional — add images to src/assets/services/) */}
              {service.img && (
                <div className="relative h-48 overflow-hidden group">
                  <img
                    src={service.img}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dental-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Service badge */}
                  <span className={`absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold tracking-tight shadow-md ${
                    service.accent
                  }`}>
                    <span className="h-2 w-2 rounded-full bg-current" />
                    {service.title}
                  </span>
                </div>
              )}

              <div className="p-7">
                <h3 className="mb-2.5 font-serif text-xl font-bold text-dental-dark">
                  {service.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-gray-600">
                  {service.desc}
                </p>
                <button
                  type="button"
                  onClick={() => prefillBooking({ service: service.title })}
                  className="inline-flex items-center gap-1.5 w-full justify-center rounded-xl bg-dental-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-dental-500/25 transition-all hover:bg-dental-600 hover:-translate-y-0.5 active:scale-95"
                >
                  Book This Service <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

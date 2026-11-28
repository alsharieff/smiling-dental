import { Phone, Award } from "lucide-react";
import { CLINIC_INFO } from "../../data/clinicData";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Image Stack */}
        <div className="relative mx-auto w-full max-w-md aspect-doctor">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80&auto=format&fit=crop"
            alt="Dentist performing a procedure with modern equipment"
            loading="lazy"
            decoding="async"
            width="600"
            height="450"
            className="w-full h-full object-cover shadow-2xl"
          />
          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=350&q=80&auto=format&fit=crop"
            alt="Modern dental clinic interior"
            loading="lazy"
            decoding="async"
            width="350"
            height="263"
            className="absolute -bottom-5 -right-4 hidden w-44 rounded-2xl border-4 border-white object-cover shadow-xl sm:block"
          />
          <div className="absolute -top-4 right-3 flex items-center gap-2.5 rounded-2xl border border-dental-100 bg-white px-4 py-3 shadow-lg">
            <Award className="h-6 w-6 text-dental-500" aria-hidden="true" />
            <div className="text-xs">
              <strong className="block font-bold text-dental-dark">
                ADA Accredited
              </strong>
              <span className="text-gray-500">Since 2012</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div>
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            About Our Practice
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            More Than a Clinic —
            <br />
            <em className="not-italic text-dental-500">
              A Community of Care
            </em>
          </h2>
          <p className="mb-4 text-gray-600">
            At{" "}
            <strong className="text-dental-dark">{CLINIC_INFO.name}</strong>
            , we believe every patient in Makati deserves a personalized
            experience. Our team of PRC-licensed dental professionals
            combines clinical expertise with genuine compassion to deliver
            outstanding care in the heart of Makati City.
          </p>
          <p className="mb-6 text-gray-600">
            Founded in 2012, we've grown into one of the most trusted names
            for families across Makati, Legazpi Village, BGC, Rockwell, and
            surrounding Metro Manila areas. Our state-of-the-art clinic on
            Sen. Gil Puyat Avenue is equipped with digital X-rays, 3D
            scanning, and laser dentistry technology.
          </p>

          <ul className="mb-8 space-y-3">
            {[
              "Digital X-rays with 90% less radiation",
              "Same-day emergency appointments available",
              "Flexible payment plans & HMO insurance accepted",
              "Multilingual staff & accessible facilities",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-gray-700"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dental-100 text-xs font-bold text-dental-600">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <a
              href="#appointment"
              className="rounded-full bg-dental-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-dental-600"
            >
              Book a Visit
            </a>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-dental-500 px-6 py-3 text-sm font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

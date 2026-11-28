import { CLINIC_INFO } from "../../data/clinicData";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-dental-bg py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            Contact
          </span>
          <h2 className="font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            Visit Our{" "}
            <em className="not-italic text-dental-500">Makati Clinic</em>
          </h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-2 text-2xl" aria-hidden="true">
                📍
              </div>
              <h3 className="mb-1 font-bold text-dental-dark">Address</h3>
              <address className="not-italic text-sm text-gray-600">
                {CLINIC_INFO.street}
                <br />
                {CLINIC_INFO.city} {CLINIC_INFO.postal}
              </address>
              <p className="mt-1.5 text-xs text-gray-500">
                Near Ayala MRT Station • Accessible from BGC & Rockwell
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  `${CLINIC_INFO.street}, ${CLINIC_INFO.city}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium text-dental-500 underline underline-offset-4"
              >
                Get Directions on Google Maps →
              </a>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-2 text-2xl" aria-hidden="true">
                📞
              </div>
              <h3 className="mb-1 font-bold text-dental-dark">Phone</h3>
              <p className="text-sm text-gray-600">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="font-semibold text-dental-500"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-gray-500">
                Emergency: monitored after hours
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-2 text-2xl" aria-hidden="true">
                🕐
              </div>
              <h3 className="mb-1 font-bold text-dental-dark">
                Clinic Hours
              </h3>
              <p className="text-sm text-gray-600">
                Mon–Fri: 8:00 AM – 6:00 PM
              </p>
              <p className="text-sm text-gray-600">
                Saturday: 9:00 AM – 3:00 PM
              </p>
              <p className="text-sm text-gray-500">Sunday: Closed</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm lg:col-span-7">
            <iframe
              title="Smiling Dental Makati Google Map"
              src="https://maps.google.com/maps?q=345+Sen+Gil+Puyat+Ave+Makati+City&output=embed"
              width="600"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

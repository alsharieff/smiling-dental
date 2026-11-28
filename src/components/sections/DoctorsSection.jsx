import { GraduationCap } from "lucide-react";
import { DOCTORS } from "../../data/clinicData";

export default function DoctorsSection({ prefillBooking }) {
  return (
    <section id="doctors" className="bg-dental-bg py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            Meet the Team
          </span>
          <h2 className="mb-3 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            Our Expert{" "}
            <em className="not-italic text-dental-500">Dental Doctors</em>
          </h2>
          <p className="text-gray-500">
            Passionate professionals dedicated to your oral health and your
            confidence.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {DOCTORS.map((doc) => (
            <div
              key={doc.name}
              className={`relative overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                doc.featured
                  ? "border-dental-500 ring-1 ring-dental-500"
                  : "border-gray-200"
              }`}
            >
              {doc.featured && (
                <span className="absolute left-4 top-4 z-10 rounded-full bg-dental-500 px-3 py-1 text-xs font-bold text-white">
                  Lead Doctor
                </span>
              )}
              <div className="relative h-72 overflow-hidden aspect-doctor">
                <img
                  src={doc.img}
                  alt={doc.name}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="300"
                  className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-dental-600 backdrop-blur">
                  {doc.specialty}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-lg font-bold text-dental-dark">
                  {doc.name}
                </h3>
                <p className="mb-3 text-sm font-semibold text-dental-500">
                  {doc.title}
                </p>
                <p className="mb-4 text-sm leading-relaxed text-gray-500">
                  {doc.bio}
                </p>
                <div className="mb-5 flex items-center gap-1.5 text-xs text-gray-500">
                  <GraduationCap className="h-4 w-4 text-dental-500" aria-hidden="true" />
                  <span>{doc.education}</span>
                </div>
                <button
                  type="button"
                  onClick={() => prefillBooking({ doctor: doc.name })}
                  className="rounded-full border-2 border-dental-500 px-4 py-2 text-xs font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white"
                >
                  Book with Doctor
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

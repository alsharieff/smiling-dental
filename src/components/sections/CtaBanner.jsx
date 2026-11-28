import { CLINIC_INFO } from "../../data/clinicData";

export default function CtaBanner() {
  return (
    <section className="bg-gradient-to-br from-dental-dark to-[#1a3d2b] py-16 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
        <div>
          <h2 className="mb-2 font-serif text-2xl font-bold sm:text-3xl">
            Your Perfect Smile is{" "}
            <em className="italic text-dental-mint">One Click Away.</em>
          </h2>
          <p className="text-white/75">
            Book your free consultation today — no obligation, no pressure.
            Just better dental care.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#appointment"
            className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-dental-600 transition hover:bg-dental-50"
          >
            Book Free Consultation
          </a>
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="rounded-full border-2 border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Call {CLINIC_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

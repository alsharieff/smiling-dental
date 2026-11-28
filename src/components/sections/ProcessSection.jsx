import { PROCESS_STEPS } from "../../data/clinicData";

export default function ProcessSection() {
  return (
    <section id="process" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            Simple Steps
          </span>
          <h2 className="font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            Your Journey to a{" "}
            <em className="not-italic text-dental-500">Perfect Smile</em>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div key={step.num} className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-dental-500 to-dental-600 font-serif text-xl font-bold text-white shadow-lg shadow-dental-500/25 transition hover:scale-110">
                {step.num}
              </div>
              <h3 className="mb-2 font-serif text-lg font-bold text-dental-dark">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

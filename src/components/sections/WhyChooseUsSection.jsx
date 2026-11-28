import { Sparkles } from "lucide-react";
import { WHY_CHOOSE_US } from "../../data/clinicData";

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="border-y border-dental-100 bg-dental-50 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Heading */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="h-1 w-6 bg-dental-500 rounded-full" />
            <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
              Why Choose Us
            </span>
          </div>
          <h2 className="mb-6 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            The{" "}
            <em className="not-italic text-dental-500">Smiling Dental</em>
            <br />
            Difference
          </h2>
          <p className="mb-8 text-gray-600 leading-relaxed">
            We go beyond routine care. Here's why thousands of patients
            choose us and keep coming back.
          </p>
          <a
            href="#appointment"
            className="inline-flex items-center gap-2 rounded-full bg-dental-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-dental-500/25 transition-all hover:bg-dental-600 hover:-translate-y-0.5 active:scale-95"
          >
            Schedule Today <Sparkles className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Right: Feature Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="relative flex flex-col justify-between h-full rounded-3xl border border-dental-50/60 bg-white p-7 transition-all duration-300 hover:border-dental-200 hover:shadow-xl hover:-translate-y-1 group"
            >
              {/* Single Luxury Icon */}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-dental-50 text-dental-500 shadow-sm group-hover:bg-dental-500 group-hover:text-white transition-colors duration-300">
                <Sparkles className="h-6 w-6" />
              </div>

              <div className="mt-6 flex flex-col justify-between h-full">
                <div>
                  <h3 className="mb-2 font-serif text-xl font-bold text-dental-dark">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-dental-500/60">
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-dental-50/40">
                    <span className="absolute inset-0 rounded-full border-t-2 border-dental-500 animate-spin" />
                  </span>
                  <span>Premium Care</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ChevronDown } from "lucide-react";
import { FAQS } from "../../data/clinicData";

export default function FaqSection({ openFaq, setOpenFaq }) {
  return (
    <section id="faq" className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            FAQ
          </span>
          <h2 className="mb-3 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            Common <em className="not-italic text-dental-500">Questions</em>
          </h2>
          <p className="mb-6 text-gray-500">
            Everything you need to know before your first visit.
          </p>
          <a
            href="#appointment"
            className="inline-block rounded-full border-2 border-dental-500 px-5 py-2.5 text-sm font-semibold text-dental-500 transition hover:bg-dental-500 hover:text-white"
          >
            Ask Us Directly
          </a>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? "border-dental-200 bg-dental-bg shadow-sm"
                    : "border-gray-200 bg-dental-bg"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-dental-dark sm:text-base"
                >
                  <span className={isOpen ? "text-dental-600" : ""}>
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${
                      isOpen ? "rotate-180 text-dental-500" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-gray-600">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

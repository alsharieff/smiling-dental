import { TESTIMONIALS } from "../../data/clinicData";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-dental-bg py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-dental-500">
            Patient Stories
          </span>
          <h2 className="mb-3 font-serif text-3xl font-bold text-dental-dark sm:text-4xl">
            What Our{" "}
            <em className="not-italic text-dental-500">Patients Say</em>
          </h2>
          <p className="text-gray-500">
            Don't just take our word for it — hear from people who've
            trusted us with their smiles.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="mb-3 text-lg tracking-wider text-amber-500">
                  ★★★★★
                </div>
                <blockquote className="mb-6 text-sm leading-relaxed text-gray-600 sm:text-base">
                  {review.text}
                </blockquote>
              </div>
              <footer className="flex items-center gap-3.5">
                <img
                  src={review.img}
                  alt={review.name}
                  loading="lazy"
                  decoding="async"
                  width="80"
                  height="80"
                  className="h-11 w-11 rounded-full object-cover aspect-square"
                />
                <div>
                  <cite className="block not-italic text-sm font-bold text-dental-dark">
                    {review.name}
                  </cite>
                  <span className="text-xs font-medium text-dental-500">
                    {review.role}
                  </span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
